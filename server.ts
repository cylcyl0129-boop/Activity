import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

type DayType = 'working_days' | 'calendar_days';

interface RuleRecord {
  doc_id: string;
  category: string;
  law_name: string;
  article: string;
  title: string;
  applies_to: string[];
  lead_time_days: number | null;
  day_type: DayType | null;
  summary: string;
  content: string;
  source_file: string;
  updated_at: string;
}

interface EventSpec {
  event_type: string | null;
  target_date: string | null;
  headcount: number | null;
  budget: number | null;
  venue_type: string | null;
  has_overnight_or_bus: boolean | null;
  notes: string;
}

interface ToolCallLog {
  tool_name: string;
  arguments: Record<string, unknown>;
  summary: string;
  sources: string[];
  raw_output: unknown;
}

interface TaskNode {
  task_id: string;
  title: string;
  category: string;
  due_date: string | null;
  lead_time_days: number;
  day_type: DayType;
  depends_on: string[];
  source_type: '規章明文規定' | '系統推估建議';
  reference: string;
  description: string;
}

interface RiskAlert {
  level: 'info' | 'warning' | 'critical';
  title: string;
  detail: string;
  source_type: '規章明文規定' | '系統推估建議';
  reference: string;
}

interface BudgetLineItem {
  item_name: string;
  category: string;
  ratio: number;
  estimated_amount: number;
  note: string;
}

interface AgentPlanResult {
  status: 'need_clarification' | 'ready';
  clarification_question: string;
  missing_fields: string[];
  spec: EventSpec;
  thought_steps: string[];
  tool_logs: ToolCallLog[];
  tasks: TaskNode[];
  budget_items: BudgetLineItem[];
  risk_alerts: RiskAlert[];
  matched_rules?: RuleRecord[];
}

const SYSTEM_PROMPT = `你是「活動總管小精靈」，專門協助國立臺中科技大學學生社團、系學會與籌備團隊規劃活動排程、檢索課指組法令規章與估算初步預算。

請嚴格遵守以下行為準則：
1. 需求完整性判斷：
   - 必要參數包含：活動類型（event_type，如迎新、茶會、社博擺攤、講座、成發、校外旅遊等）、活動目標日期（target_date，YYYY-MM-DD）、參加人數（headcount）、總預算金額（budget）、活動性質／場地類型（venue_type，如校內、校外、校際）。
   - 若關鍵資訊不足或模糊，先針對缺漏欄位提出簡潔、友善且一次到位的追問，不要在資訊未齊全時硬編日期或預算。
2. 事實依據與防幻覺：
   - 凡涉及校內申請天數、核銷時程、補助限制、場地規範、保險與租車檢核，必須以檢索到的課指組規章條文為準，並附上法規名稱與條號／出處。
   - 規章未明文寫出的排程建議、比例估算或實務提醒，必須明確標示為「系統推估建議」，不得假裝是法規明文規定。
   - 若規章資料中查無特定細節，直接說明目前規章庫無明文記載，請以課指組最新公告或承辦員為準，絕不捏造條號或數字。
3. 輸出結構：
   - 完整呈現「思考拆解過程 → 工具呼叫紀錄 → 待辦清單／時程表／預算分配／風險預警」。`;

const FIELD_QUESTION_MAP: Record<string, string> = {
  event_type: '活動類型是什麼（例如：迎新、茶會、社博擺攤、講座、成果發表或校外活動）？',
  target_date: '預計舉辦的日期是哪一天（例如：2027-03-15）？',
  headcount: '預計參加人數大約幾人？',
  budget: '這場活動的預估總預算大約是多少元（若尚未編列可先填 0 或說明）？',
  venue_type: '活動主要在「校內」、「校外」還是「校際」辦理？',
};

function buildClarificationMessage(missingFields: string[]): string {
  const questions = missingFields
    .map((f) => FIELD_QUESTION_MAP[f])
    .filter((q): q is string => Boolean(q));
  if (questions.length === 0) {
    return '';
  }
  const lines = ['為了幫你精準推算截止日、檢核課指組規章並試算預算，還需要補齊以下資訊：'];
  questions.forEach((q, idx) => {
    lines.push(`${idx + 1}. ${q}`);
  });
  return lines.join('\n');
}

function findMissingFields(spec: EventSpec): string[] {
  const missing: string[] = [];
  if (!spec.event_type) missing.push('event_type');
  if (!spec.target_date) missing.push('target_date');
  if (spec.headcount === null || spec.headcount === undefined || spec.headcount <= 0) {
    missing.push('headcount');
  }
  if (spec.budget === null || spec.budget === undefined || spec.budget < 0) {
    missing.push('budget');
  }
  if (!spec.venue_type) missing.push('venue_type');
  return missing;
}

class RegulationRAGTool {
  records: RuleRecord[];

  constructor(jsonlPaths: string[]) {
    this.records = [];
    for (const filePath of jsonlPaths) {
      if (!fs.existsSync(filePath)) continue;
      const raw = fs.readFileSync(filePath, 'utf-8');
      for (const line of raw.split('\n')) {
        const trimmed = line.trim();
        if (!trimmed) continue;
        try {
          this.records.push(JSON.parse(trimmed) as RuleRecord);
        } catch {
          continue;
        }
      }
    }
  }

  search(
    query: string,
    options: { category?: string | null; applies_to?: string | null; top_k?: number } = {}
  ): RuleRecord[] {
    const { category = null, applies_to = null, top_k = 5 } = options;
    const queryLower = query.toLowerCase().trim();
    const keywords = queryLower
      .replace(/[、，]/g, ' ')
      .split(/\s+/)
      .filter(Boolean);

    const scored: Array<{ score: number; rec: RuleRecord }> = [];
    for (const rec of this.records) {
      if (category && rec.category !== category) continue;

      let score = 0;
      const recApplies = (rec.applies_to || []).map((x) => String(x).toLowerCase());
      if (applies_to && recApplies.includes(applies_to.toLowerCase())) {
        score += 4;
      }

      const haystack = [
        rec.title || '',
        rec.summary || '',
        rec.content || '',
        rec.law_name || '',
        rec.category || '',
        recApplies.join(' '),
      ]
        .join(' ')
        .toLowerCase();

      if (queryLower && haystack.includes(queryLower)) {
        score += 6;
      }

      for (const kw of keywords) {
        if (haystack.includes(kw)) {
          score += 2;
        }
      }

      if (score > 0) {
        scored.push({ score, rec });
      }
    }

    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, top_k).map((item) => item.rec);
  }
}

type ProfileTuple = [string, string, number, string];

const TYPE_PROFILES: Record<string, ProfileTuple[]> = {
  迎新: [
    ['場地與器材佈置', '場地器材', 0.2, '系統推估建議：含場地借用支援、道具與音控需求'],
    ['迎新餐飲與茶點', '餐飲茶點', 0.3, '系統推估建議：依人數估算點心/飲水（注意校外/補助規範）'],
    ['活動文宣與名牌道具', '文宣材料', 0.25, '系統推估建議：海報、手冊、闖關道具與材料'],
    ['交通與保險/雜支', '交通保險', 0.15, '系統推估建議：校外活動需留意平安險與家長同意書'],
    ['預備金', '預備金', 0.1, '系統推估建議：因應臨時增額或突發狀況'],
  ],
  茶會: [
    ['茶點與飲品', '餐飲茶點', 0.45, '系統推估建議：茶會核心項目，留意食品安全與包裝'],
    ['場地佈置與文宣', '文宣材料', 0.25, '系統推估建議：海報、桌牌與現場佈置'],
    ['活動道具與用品', '場地器材', 0.15, '系統推估建議：杯盤、清潔與活動小物'],
    ['預備金', '預備金', 0.15, '系統推估建議：應付臨時出席人數變動'],
  ],
  社博擺攤: [
    ['攤位視覺與文宣海報', '文宣材料', 0.4, '系統推估建議：海報、傳單、展示立牌（需注意核章與張貼規定）'],
    ['招募小物與體驗材料', '場地器材', 0.35, '系統推估建議：吸引新生體驗或追蹤的器材/小物'],
    ['幹部飲水與輪班點心', '餐飲茶點', 0.1, '系統推估建議：擺攤時段幹部補充能量'],
    ['預備金', '預備金', 0.15, '系統推估建議：補印文宣或應急耗材'],
  ],
  講座: [
    ['講者致謝與交通/接待', '交通保險', 0.35, '系統推估建議：若涉校外人士或出差報支需依學校規定'],
    ['場地支援與設備', '場地器材', 0.2, '系統推估建議：視場地需求確認麥克風、投影與音控'],
    ['文宣海報與講義印刷', '文宣材料', 0.25, '系統推估建議：宣傳海報、報名/簽到與講義印製'],
    ['茶水/點心', '餐飲茶點', 0.1, '系統推估建議：講者與工作人員飲水點心'],
    ['預備金', '預備金', 0.1, '系統推估建議：臨時行政或器材調整'],
  ],
};

const DEFAULT_PROFILE: ProfileTuple[] = [
  ['場地與器材', '場地器材', 0.25, '系統推估建議：場地支援、器材與現場設備'],
  ['餐飲與茶點', '餐飲茶點', 0.25, '系統推估建議：依活動時長與人數配置'],
  ['文宣與活動材料', '文宣材料', 0.25, '系統推估建議：海報、印刷與活動耗材'],
  ['交通/保險/行政雜支', '交通保險', 0.15, '系統推估建議：視活動性質確認保險與核銷單據'],
  ['預備金', '預備金', 0.1, '系統推估建議：建議保留 10% 彈性預備金'],
];

class BudgetEstimatorTool {
  estimate(
    eventType: string | null,
    totalBudget: number,
    headcount: number | null = null
  ): BudgetLineItem[] {
    const budget = Math.max(0, Math.trunc(totalBudget));
    const profile = TYPE_PROFILES[eventType || ''] || DEFAULT_PROFILE;

    const items: BudgetLineItem[] = [];
    let allocated = 0;
    profile.forEach(([name, cat, ratio, baseNote], idx) => {
      let amount: number;
      if (idx < profile.length - 1) {
        amount = Math.round(budget * ratio);
        allocated += amount;
      } else {
        amount = Math.max(0, budget - allocated);
      }

      let perHeadHint = '';
      if (headcount && headcount > 0 && cat === '餐飲茶點' && amount > 0) {
        perHeadHint = `（約每人 ${(amount / headcount).toFixed(1)} 元）`;
      }

      items.push({
        item_name: name,
        category: cat,
        ratio,
        estimated_amount: amount,
        note: `${baseNote}${perHeadHint}`,
      });
    });

    return items;
  }
}

function parseIsoDate(iso: string): Date {
  const parts = iso.split('-').map(Number);
  return new Date(parts[0], parts[1] - 1, parts[2]);
}

function formatIsoDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

class DateCalculatorTool {
  holidays: Set<string>;

  constructor(holidays: Set<string> = new Set()) {
    this.holidays = holidays;
  }

  isWorkingDay(d: Date): boolean {
    const day = d.getDay();
    if (day === 0 || day === 6) return false;
    if (this.holidays.has(formatIsoDate(d))) return false;
    return true;
  }

  subtractDays(targetDate: Date, days: number, dayType: DayType = 'calendar_days'): Date {
    const result = new Date(targetDate.getTime());
    if (days <= 0) return result;
    if (dayType === 'calendar_days') {
      result.setDate(result.getDate() - days);
      return result;
    }
    let remaining = days;
    while (remaining > 0) {
      result.setDate(result.getDate() - 1);
      if (this.isWorkingDay(result)) {
        remaining -= 1;
      }
    }
    return result;
  }

  addCalendarDays(baseDate: Date, days: number): Date {
    const result = new Date(baseDate.getTime());
    result.setDate(result.getDate() + days);
    return result;
  }

  checkLeadTimeFeasibility(
    dueDate: Date,
    referenceToday: Date
  ): { is_feasible: boolean; days_until_due: number } {
    const a = new Date(referenceToday.getFullYear(), referenceToday.getMonth(), referenceToday.getDate());
    const b = new Date(dueDate.getFullYear(), dueDate.getMonth(), dueDate.getDate());
    const deltaDays = Math.round((b.getTime() - a.getTime()) / 86400000);
    return {
      is_feasible: deltaDays >= 0,
      days_until_due: deltaDays,
    };
  }
}

class EventManagerPlanner {
  ragTool: RegulationRAGTool;
  dateTool: DateCalculatorTool;
  budgetTool: BudgetEstimatorTool;
  groqApiKey: string;
  model: string;

  constructor(ragTool: RegulationRAGTool) {
    this.ragTool = ragTool;
    this.dateTool = new DateCalculatorTool();
    this.budgetTool = new BudgetEstimatorTool();
    this.groqApiKey = process.env.GROQ_API_KEY || '';
    this.model = process.env.GROQ_MODEL || 'llama-3.3-70b-versatile';
  }

  async extractSpec(
    userInput: string,
    currentSpec?: Partial<EventSpec> | null,
    todayIso?: string
  ): Promise<EventSpec> {
    const base: EventSpec = {
      event_type: currentSpec?.event_type || null,
      target_date: currentSpec?.target_date || null,
      headcount: currentSpec?.headcount ?? null,
      budget: currentSpec?.budget ?? null,
      venue_type: currentSpec?.venue_type || null,
      has_overnight_or_bus: currentSpec?.has_overnight_or_bus ?? null,
      notes: currentSpec?.notes || '',
    };

    const text = userInput.trim();
    if (!text) return base;

    if (this.groqApiKey) {
      const extracted = await this.extractWithGroq(text, todayIso || formatIsoDate(new Date()));
      if (extracted) {
        if (extracted.event_type && !base.event_type) base.event_type = String(extracted.event_type);
        if (extracted.target_date && !base.target_date) base.target_date = String(extracted.target_date);
        if (typeof extracted.headcount === 'number' && extracted.headcount > 0 && base.headcount === null) {
          base.headcount = Math.trunc(extracted.headcount);
        }
        if (typeof extracted.budget === 'number' && extracted.budget >= 0 && base.budget === null) {
          base.budget = Math.trunc(extracted.budget);
        }
        if (extracted.venue_type && !base.venue_type) base.venue_type = String(extracted.venue_type);
        if (typeof extracted.has_overnight_or_bus === 'boolean' && base.has_overnight_or_bus === null) {
          base.has_overnight_or_bus = extracted.has_overnight_or_bus;
        }
      }
    }

    return this.fallbackRuleExtract(text, base, todayIso);
  }

  async extractWithGroq(text: string, todayIso: string): Promise<Record<string, unknown> | null> {
    const prompt =
      '請從以下使用者輸入擷取活動需求，僅回傳合法 JSON 物件，不要加其他文字：\n' +
      '{"event_type": str|null, "target_date": "YYYY-MM-DD"|null, ' +
      '"headcount": int|null, "budget": int|null, ' +
      '"venue_type": "校內"|"校外"|"校際"|"線上"|null, ' +
      '"has_overnight_or_bus": bool|null}\n' +
      `今天日期為：${todayIso}\n` +
      `使用者輸入：${text}`;

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    try {
      const resp = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${this.groqApiKey}`,
        },
        body: JSON.stringify({
          model: this.model,
          temperature: 0,
          response_format: { type: 'json_object' },
          messages: [
            { role: 'system', content: SYSTEM_PROMPT },
            { role: 'user', content: prompt },
          ],
        }),
        signal: controller.signal,
      });
      clearTimeout(timer);
      if (!resp.ok) return null;
      const data = (await resp.json()) as {
        choices?: Array<{ message?: { content?: string } }>;
      };
      const content = data.choices?.[0]?.message?.content;
      if (!content) return null;
      return JSON.parse(content) as Record<string, unknown>;
    } catch {
      clearTimeout(timer);
      return null;
    }
  }

  fallbackRuleExtract(text: string, spec: EventSpec, todayIso?: string): EventSpec {
    if (!spec.event_type) {
      const keywords = [
        '迎新',
        '茶會',
        '社博',
        '擺攤',
        '講座',
        '成發',
        '成果發表',
        '社遊',
        '旅遊',
        '競賽',
        '研習',
        '幹部訓練',
        '幹訓',
        '送舊',
        '社員大會',
        '社長改選',
      ];
      for (const kw of keywords) {
        if (text.includes(kw)) {
          if (kw === '社博' || kw === '擺攤') {
            spec.event_type = '社博擺攤';
          } else if (kw === '成果發表') {
            spec.event_type = '成發';
          } else if (kw === '社遊') {
            spec.event_type = '旅遊';
          } else if (kw === '幹部訓練' || kw === '幹訓') {
            spec.event_type = '研習';
          } else {
            spec.event_type = kw;
          }
          break;
        }
      }
    }

    if (!spec.target_date) {
      const isoMatch = text.match(/(20\d{2})[-/](\d{1,2})[-/](\d{1,2})/);
      if (isoMatch) {
        spec.target_date = `${isoMatch[1]}-${String(Number(isoMatch[2])).padStart(2, '0')}-${String(Number(isoMatch[3])).padStart(2, '0')}`;
      } else {
        const mdMatch = text.match(/(?:(20\d{2})\s*年\s*)?(\d{1,2})\s*月\s*(\d{1,2})\s*[日號]/);
        if (mdMatch) {
          const ref = todayIso ? parseIsoDate(todayIso) : new Date();
          let y = mdMatch[1] ? Number(mdMatch[1]) : ref.getFullYear();
          const m = Number(mdMatch[2]);
          const d = Number(mdMatch[3]);
          const candidate = new Date(y, m - 1, d);
          if (!mdMatch[1] && candidate < ref) {
            y += 1;
          }
          spec.target_date = `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
        }
      }
    }

    if (spec.headcount === null || spec.headcount === undefined) {
      const headMatch = text.match(/(\d{1,4})\s*(?:人|名|位)/);
      if (headMatch) {
        spec.headcount = Number(headMatch[1]);
      }
    }

    if (spec.budget === null || spec.budget === undefined) {
      const budgetMatch =
        text.match(/預算[^\d]{0,4}(\d[\d,]*)/) ||
        text.match(/(\d[\d,]*)\s*(?:元|塊|NTD)/i) ||
        text.match(/經費[^\d]{0,4}(\d[\d,]*)/);
      if (budgetMatch) {
        spec.budget = Number(budgetMatch[1].replace(/,/g, ''));
      }
    }

    if (!spec.venue_type) {
      if (
        text.includes('校外') ||
        text.includes('旅遊') ||
        text.includes('社遊') ||
        text.includes('租車') ||
        text.includes('遊覽車') ||
        text.includes('露營') ||
        text.includes('兩天一夜')
      ) {
        spec.venue_type = '校外';
      } else if (text.includes('校際')) {
        spec.venue_type = '校際';
      } else if (text.includes('線上')) {
        spec.venue_type = '線上';
      } else if (
        text.includes('校內') ||
        text.includes('活動中心') ||
        text.includes('音樂廳') ||
        text.includes('教室') ||
        text.includes('演講廳')
      ) {
        spec.venue_type = '校內';
      }
    }

    if (spec.has_overnight_or_bus === null) {
      if (['遊覽車', '租車', '過夜', '住宿', '露營', '兩天一夜', '三天兩夜'].some((k) => text.includes(k))) {
        spec.has_overnight_or_bus = true;
      }
    }

    return spec;
  }

  async run(
    userInput: string,
    currentSpec?: Partial<EventSpec> | null,
    referenceToday?: Date
  ): Promise<AgentPlanResult> {
    const today = referenceToday || new Date();
    const todayIso = formatIsoDate(today);
    const spec = await this.extractSpec(userInput, currentSpec, todayIso);
    const missing = findMissingFields(spec);

    const thoughtSteps: string[] = [
      `步驟 1（需求解析）：擷取活動類型=${spec.event_type || '未提供'}、目標日期=${spec.target_date || '未提供'}、人數=${spec.headcount || '未提供'}、預算=${spec.budget !== null && spec.budget !== undefined ? spec.budget : '未提供'}、場地類型=${spec.venue_type || '未提供'}。`,
    ];

    if (missing.length > 0) {
      thoughtSteps.push(`步驟 2（完整性檢核）：偵測到缺漏欄位 ${JSON.stringify(missing)}，暫停排程並產生追問。`);
      return {
        status: 'need_clarification',
        clarification_question: buildClarificationMessage(missing),
        missing_fields: missing,
        spec,
        thought_steps: thoughtSteps,
        tool_logs: [],
        tasks: [],
        budget_items: [],
        risk_alerts: [],
      };
    }

    const targetDt = parseIsoDate(String(spec.target_date));
    thoughtSteps.push('步驟 2（完整性檢核）：必要參數已齊全，進入動態工具呼叫與任務拆解。');

    const toolLogs: ToolCallLog[] = [];

    const venueKeyword = spec.venue_type === '校外' ? '校外活動' : spec.venue_type === '校際' ? '校際活動' : '校內活動';
    const ragQuery = `${spec.event_type} ${venueKeyword} 活動申請 場地借用 經費補助 成果報告 保險`;
    const rules = this.ragTool.search(ragQuery, {
      applies_to: spec.event_type,
      top_k: 6,
    });

    toolLogs.push({
      tool_name: 'rag_regulations.search',
      arguments: { query: ragQuery, applies_to: spec.event_type, top_k: 6 },
      summary: `檢索到 ${rules.length} 筆相關課指組規章與表單規範。`,
      sources: rules.map((r) => `${r.law_name}（${r.article}）`),
      raw_output: rules,
    });

    const budgetItems = this.budgetTool.estimate(
      spec.event_type,
      Number(spec.budget || 0),
      spec.headcount
    );

    toolLogs.push({
      tool_name: 'budget_estimator.estimate',
      arguments: { event_type: spec.event_type, total_budget: spec.budget, headcount: spec.headcount },
      summary: `依「${spec.event_type}」與總預算 ${spec.budget} 元試算 ${budgetItems.length} 項建議分配（系統推估建議）。`,
      sources: ['budget_estimator.py（系統推估建議）'],
      raw_output: budgetItems,
    });

    const { tasks, calcLogs } = this.buildTasksAndDates(spec, targetDt);
    toolLogs.push({
      tool_name: 'date_calculator.subtract_days',
      arguments: { target_date: formatIsoDate(targetDt), task_count: tasks.length },
      summary: `以活動日 ${formatIsoDate(targetDt)} 為基準推算 ${tasks.length} 項任務截止日。`,
      sources: ['date_calculator.py', '課指組相關規章天數欄位'],
      raw_output: calcLogs,
    });

    const riskAlerts = this.buildRiskAlerts(spec, tasks, today);
    thoughtSteps.push(`步驟 3（排程與風險檢核）：完成 ${tasks.length} 項任務排程與 ${riskAlerts.length} 則風險預警。`);

    return {
      status: 'ready',
      clarification_question: '',
      missing_fields: [],
      spec,
      thought_steps: thoughtSteps,
      tool_logs: toolLogs,
      tasks,
      budget_items: budgetItems,
      risk_alerts: riskAlerts,
      matched_rules: rules,
    };
  }

  buildTasksAndDates(
    spec: EventSpec,
    targetDt: Date
  ): { tasks: TaskNode[]; calcLogs: Array<Record<string, unknown>> } {
    const tasks: TaskNode[] = [];
    const calcLogs: Array<Record<string, unknown>> = [];

    const addTask = (
      taskId: string,
      title: string,
      category: string,
      leadDays: number,
      dayType: DayType,
      dependsOn: string[],
      sourceType: '規章明文規定' | '系統推估建議',
      reference: string,
      description: string,
      afterEvent = false
    ) => {
      const dueDt = afterEvent
        ? this.dateTool.addCalendarDays(targetDt, leadDays)
        : this.dateTool.subtractDays(targetDt, leadDays, dayType);
      const dueIso = formatIsoDate(dueDt);
      tasks.push({
        task_id: taskId,
        title,
        category,
        due_date: dueIso,
        lead_time_days: leadDays,
        day_type: dayType,
        depends_on: dependsOn,
        source_type: sourceType,
        reference,
        description,
      });
      calcLogs.push({
        task_id: taskId,
        title,
        due_date: dueIso,
        lead_days: leadDays,
        day_type: dayType,
      });
    };

    addTask(
      'T1',
      '擬定活動企劃書、經費預算表與徵詢輔導老師同意',
      '活動申請',
      spec.venue_type === '校外' ? 14 : 12,
      'calendar_days',
      [],
      '系統推估建議',
      '社團舉辦活動申請表注意事項 / 學生社團組織及活動要點',
      '系統推估建議：先完成企劃書與預算表，並取得指導老師同意以利後續送件。'
    );

    if (spec.venue_type === '校外') {
      const isGroupTrip = spec.event_type === '旅遊' || Boolean(spec.has_overnight_or_bus);
      addTask(
        'T2',
        isGroupTrip
          ? '提送校外團體旅遊活動申請表、計畫書、預算表、名冊二份、家長同意書與保險資料'
          : '提送校外活動申請表、計畫書、預算表、名冊、家長同意書與保險資料',
        '活動申請',
        isGroupTrip ? 21 : 14,
        'calendar_days',
        ['T1'],
        '規章明文規定',
        isGroupTrip
          ? '國立臺中科技大學系科辦校外團體旅遊活動申請表（舉辦日3週前提出） / 學生校外活動安全輔導要點第五點'
          : '社團舉辦活動申請表注意事項（校外活動提前2週提出） / 學生校外活動安全輔導要點第五點（出發前一週送件備查）',
        isGroupTrip
          ? '校外團體旅遊活動應於舉辦日 3 週前提出申請，並備齊十年內遊覽車證件、契約書、司機駕照、旅平險、家長同意書及名冊二份。'
          : '校外活動申請表及相關文件應於舉辦日前 2 週提出，並於出發前 1 週送交申請表、計畫、名冊、未成年家長同意書及保險證明（每人保額至少 100 萬元）備查。'
      );
      addTask(
        'T3',
        '確認校外活動平安保險、未成年家長同意書與租車安全檢核',
        '校外安全',
        3,
        'calendar_days',
        ['T2'],
        '規章明文規定',
        '社團舉辦活動申請表注意事項 / 車輛安全檢核項目表',
        '校外活動須辦妥平安保險並於出發前 3 日送交家長同意書；若租用車輛，得標廠商原則上於出發前三日填妥並簽章車輛安全檢核項目表。'
      );
    } else if (spec.venue_type === '校際') {
      addTask(
        'T2',
        '提送校際活動申請表、詳細活動計畫書與預算申請書',
        '活動申請',
        30,
        'calendar_days',
        ['T1'],
        '規章明文規定',
        '社團舉辦活動申請表注意事項（校際活動提前1個月提出）',
        '校際活動申請表及相關文件應於舉辦日前 1 個月提出。'
      );
    } else {
      addTask(
        'T2',
        '提送校內活動申請表、企劃書、預算表與場地借用申請',
        '場地與申請',
        10,
        'calendar_days',
        ['T1'],
        '規章明文規定',
        '社團舉辦活動申請表注意事項 / 活動中心場地借用申請表借用須知',
        '校內活動及活動中心場地借用最慢應於活動舉辦日前 10 天提出，並備齊活動企劃書等相關資料（需負責老師與系科主任簽章）。'
      );
    }

    addTask(
      'T4',
      '文宣海報送審蓋張貼章並於活動前兩週內張貼',
      '文宣宣傳',
      14,
      'calendar_days',
      ['T1'],
      '規章明文規定',
      '學務處課外活動指導組公佈欄使用暨張貼管理要點第五點',
      '海報須先送管理單位登記並加蓋張貼章；有活動日期之公告或海報張貼期限以活動日起算往前推 2 星期為限，截止日翌日起須拆除。'
    );

    addTask(
      'T5',
      '採購活動物資、確認場佈時間與行前安全/流程演練',
      '物資與執行',
      3,
      'calendar_days',
      ['T2', 'T4'],
      '系統推估建議',
      '活動中心場地借用申請表注意事項 / 學生校外活動安全輔導要點',
      '系統推估建議：完成物資盤點與場佈時段確認；若涉校外或乘車活動，落實安全須知、天候檢視與逃生演練。'
    );

    addTask(
      'T6',
      '繳交社團活動成果報告書與合規單據辦理核銷',
      '成果與核銷',
      14,
      'calendar_days',
      ['T5'],
      '規章明文規定',
      '社團舉辦活動申請表注意事項（活動結束後2週內） / 社團活動成果報告書',
      '活動結束後 2 週內應提活動成果表，申請經費補助者需加附合於規定之單據（成果報告照片高度需小於等於 8 公分）。',
      true
    );

    return { tasks, calcLogs };
  }

  buildRiskAlerts(spec: EventSpec, tasks: TaskNode[], today: Date): RiskAlert[] {
    const alerts: RiskAlert[] = [];

    if (spec.event_type && ['迎新', '送舊', '社員大會', '社長改選'].includes(spec.event_type)) {
      alerts.push({
        level: 'warning',
        title: '此類活動依規章不予經費補助',
        detail:
          '依《國立臺中科技大學學生社團活動經費補助作業要點》第四點，社團之迎新、送舊、社員大會、社長改選及經常性活動列為不予補助項目，需以自籌經費為主。',
        source_type: '規章明文規定',
        reference: '國立臺中科技大學學生社團活動經費補助作業要點 第四點',
      });
    }

    if (spec.venue_type === '校外') {
      alerts.push({
        level: 'critical',
        title: '校外活動保險、家長同意書與晚間九時回報義務',
        detail:
          '未辦妥參加同學平安保險（意外傷害醫療險）不准出隊且不予補助；未成年家長同意書須於出發前 3 日送交；活動期間負責同學須於每晚 9 時前向校安中心回報（04-2219-5999）。',
        source_type: '規章明文規定',
        reference: '社團舉辦活動申請表注意事項 / 學生校外活動安全輔導要點',
      });
    }

    for (const t of tasks) {
      if (t.due_date && !t.title.startsWith('繳交社團活動成果報告書')) {
        const dueDt = parseIsoDate(t.due_date);
        const feasibility = this.dateTool.checkLeadTimeFeasibility(dueDt, today);
        if (!feasibility.is_feasible) {
          alerts.push({
            level: 'critical',
            title: `前置時間不足：${t.title}`,
            detail: `依推算最晚截止日為 ${t.due_date}，已早於參考基準日 ${formatIsoDate(today)}（差 ${Math.abs(feasibility.days_until_due)} 天），建議調整活動日或加快行政簽核。`,
            source_type: '系統推估建議',
            reference: 'date_calculator.py',
          });
        }
      }
    }

    if ((spec.budget ?? 0) === 0) {
      alerts.push({
        level: 'info',
        title: '總預算為 0 元或尚未填寫',
        detail:
          '系統推估建議：若活動有實際支出需求，建議補填預估總預算，以便更精準分配場地/器材、餐飲、文宣與預備金。',
        source_type: '系統推估建議',
        reference: 'budget_estimator.py',
      });
    }

    return alerts;
  }
}

const rulesDir = path.resolve(__dirname, 'public/assets/aistudio');
const ragTool = new RegulationRAGTool([
  path.join(rulesDir, 'ntcut_osa_rules_batch1_5cfb85cd.txt'),
  path.join(rulesDir, 'ntcut_osa_rules_batch2_a7e2fd47.txt'),
  path.join(rulesDir, 'ntcut_osa_rules_batch3_5324fd58.txt'),
]);

const planner = new EventManagerPlanner(ragTool);

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.use((req, res, next) => {
    if (req.path.includes('.env')) {
      res.status(404).send('Not Found');
      return;
    }
    next();
  });

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, rulesCount: ragTool.records.length });
  });

  app.get('/api/rules', (_req, res) => {
    res.json({ rules: ragTool.records });
  });

  app.post('/api/plan', async (req, res) => {
    try {
      const body = (req.body || {}) as {
        prompt?: string;
        spec?: Partial<EventSpec>;
        params?: Partial<{
          eventType: string;
          event_type: string;
          date: string;
          target_date: string;
          headcount: number;
          budget: number;
          venueScope: string;
          venue_type: string;
          isOvernight: boolean;
          has_overnight_or_bus: boolean;
        }>;
        today?: string;
      };

      const incomingSpec: Partial<EventSpec> = body.spec ? { ...body.spec } : {};
      if (body.params) {
        if (body.params.event_type || body.params.eventType) {
          incomingSpec.event_type = body.params.event_type || body.params.eventType || null;
        }
        if (body.params.target_date || body.params.date) {
          incomingSpec.target_date = body.params.target_date || body.params.date || null;
        }
        if (typeof body.params.headcount === 'number') {
          incomingSpec.headcount = body.params.headcount;
        }
        if (typeof body.params.budget === 'number') {
          incomingSpec.budget = body.params.budget;
        }
        if (body.params.venue_type || body.params.venueScope) {
          incomingSpec.venue_type = body.params.venue_type || body.params.venueScope || null;
        }
        if (
          typeof body.params.has_overnight_or_bus === 'boolean' ||
          typeof body.params.isOvernight === 'boolean'
        ) {
          incomingSpec.has_overnight_or_bus =
            body.params.has_overnight_or_bus ?? body.params.isOvernight ?? null;
        }
      }

      const refToday = body.today && /^\d{4}-\d{2}-\d{2}$/.test(body.today) ? parseIsoDate(body.today) : new Date();
      const result = await planner.run(String(body.prompt || ''), incomingSpec, refToday);
      res.json(result);
    } catch (err) {
      const message = err instanceof Error ? err.message : '規劃引擎處理失敗';
      res.status(500).json({ error: message });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${port}`);
  });
}

startServer();
