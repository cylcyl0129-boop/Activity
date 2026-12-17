const TYPE_PROFILES = {
  迎新: [
    { item_name: '場地與器材佈置', category: '場地器材', ratio: 0.2, note: '系統推估建議：含場地借用支援、道具與音控需求' },
    { item_name: '迎新餐飲與茶點', category: '餐飲茶點', ratio: 0.3, note: '系統推估建議：依人數估算點心/飲水（注意校外/補助規範）' },
    { item_name: '活動文宣與名牌道具', category: '文宣材料', ratio: 0.25, note: '系統推估建議：海報、手冊、闖關道具與材料' },
    { item_name: '交通與保險/雜支', category: '交通保險', ratio: 0.15, note: '系統推估建議：校外活動需留意平安險與家長同意書' },
    { item_name: '預備金', category: '預備金', ratio: 0.1, note: '系統推估建議：因應臨時增額或突發狀況' }
  ],
  茶會: [
    { item_name: '茶點與飲品', category: '餐飲茶點', ratio: 0.45, note: '系統推估建議：茶會核心項目，留意食品安全與包裝' },
    { item_name: '場地佈置與文宣', category: '文宣材料', ratio: 0.25, note: '系統推估建議：海報、桌牌與現場佈置' },
    { item_name: '活動道具與用品', category: '場地器材', ratio: 0.15, note: '系統推估建議：杯盤、清潔與活動小物' },
    { item_name: '預備金', category: '預備金', ratio: 0.15, note: '系統推估建議：應付臨時出席人數變動' }
  ],
  社博擺攤: [
    { item_name: '攤位視覺與文宣海報', category: '文宣材料', ratio: 0.4, note: '系統推估建議：海報、傳單、展示立牌（需注意核章與張貼規定）' },
    { item_name: '招募小物與體驗材料', category: '場地器材', ratio: 0.35, note: '系統推估建議：吸引新生體驗或追蹤的器材/小物' },
    { item_name: '幹部飲水與輪班點心', category: '餐飲茶點', ratio: 0.1, note: '系統推估建議：擺攤時段幹部補充能量' },
    { item_name: '預備金', category: '預備金', ratio: 0.15, note: '系統推估建議：補印文宣或應急耗材' }
  ],
  講座: [
    { item_name: '講者致謝與交通/接待', category: '交通保險', ratio: 0.35, note: '系統推估建議：若涉校外人士或出差報支需依學校規定' },
    { item_name: '場地支援與設備', category: '場地器材', ratio: 0.2, note: '系統推估建議：視場地需求確認麥克風、投影與音控' },
    { item_name: '文宣海報與講義印刷', category: '文宣材料', ratio: 0.25, note: '系統推估建議：宣傳海報、報名/簽到與講義印製' },
    { item_name: '茶水/點心', category: '餐飲茶點', ratio: 0.1, note: '系統推估建議：講者與工作人員飲水點心' },
    { item_name: '預備金', category: '預備金', ratio: 0.1, note: '系統推估建議：臨時行政或器材調整' }
  ]
};

const DEFAULT_PROFILE = [
  { item_name: '場地與器材', category: '場地器材', ratio: 0.25, note: '系統推估建議：場地支援、器材與現場設備' },
  { item_name: '餐飲與茶點', category: '餐飲茶點', ratio: 0.25, note: '系統推估建議：依活動時長與人數配置' },
  { item_name: '文宣與活動材料', category: '文宣材料', ratio: 0.25, note: '系統推估建議：海報、印刷與活動耗材' },
  { item_name: '交通/保險/行政雜支', category: '交通保險', ratio: 0.15, note: '系統推估建議：視活動性質確認保險與核銷單據' },
  { item_name: '預備金', category: '預備金', ratio: 0.1, note: '系統推估建議：建議保留 10% 彈性預備金' }
];

function createEmptySpec() {
  return {
    event_type: null,
    target_date: null,
    headcount: null,
    budget: null,
    venue_type: null,
    has_overnight_or_bus: null,
    notes: ''
  };
}

const DEFAULT_TEAM_MEMBERS = ['總召', '活動組', '總務組', '美宣組', '器材組'];
const TEAM_STORAGE_KEY = 'ntcut_event_team_members_v1';
const SOUND_STORAGE_KEY = 'ntcut_event_sound_enabled_v1';
const PAGE_TITLES = {
  overview: '總覽與對話',
  tasks: '待辦與人員分工',
  calendar: '籌備日曆',
  budget: '預算試算表',
  forms: '官方表單下載',
  trace: '規章與 AI 依據'
};

const SPRITE_POKE_LINES = [
  {
    headline: '幹部辛苦了！小精靈幫你加滿元氣',
    bubble: '深呼吸一口氣！需要我幫你核對課指組申請截止日，或重新平衡組員任務嗎？'
  },
  {
    headline: '頭頂嫩葉感應到滿滿活動靈感！',
    bubble: '記得校內活動至少前 10 天、校外前 2 週送件，早點送審心情最踏實。'
  },
  {
    headline: '欸嘿！被你點到充電開關了',
    bubble: '小提醒：領據和核銷單據拍照留存一份雲端備份，活動結束後報帳超輕鬆！'
  },
  {
    headline: '今日社團運勢：核章一路綠燈！',
    bubble: '把分工表發給組員前，可以先試試看點一下「抽今日打氣籤」拿個好兆頭喔。'
  },
  {
    headline: '全組同心協力，活動一定大成功！',
    bubble: '如果有新想到的小細節，直接把待辦或預算項目加進去就對了。'
  }
];

const FORTUNE_CARDS = [
  {
    rank: '活動大吉',
    text: '企劃與場地溝通超順暢，老師、課指組一次看懂就蓋章！',
    tip: '小撇步：送件前先檢查活動申請表日期與海報宣傳時間是否一致。'
  },
  {
    rank: '核章順風',
    text: '今天送出去的申請文件都能快速過關，行政流程不卡關！',
    tip: '小撇步：校外過夜或包車記得附上名冊、保險證明與家長同意書。'
  },
  {
    rank: '預算充裕',
    text: '總務記帳零誤差，買完器材和點心還有餘裕加碼小驚喜！',
    tip: '小撇步：保留 10% 預備金當雨備或臨時採購緩衝，臨場最安心。'
  },
  {
    rank: '隊友神救援',
    text: '組員主動跳出來分擔工作，海報、器材與場控完美接力！',
    tip: '小撇步：到「待辦與人員分工」使用自動推薦分工，大家職責更清楚。'
  },
  {
    rank: '天氣放晴',
    text: '活動當天微風徐徐、陽光剛好，大合照每個人都超上相！',
    tip: '小撇步：還是要準備一份室內備案與雨天動線，有備無患更專業。'
  },
  {
    rank: '人氣爆棚',
    text: '報名表單一上線就秒殺額滿，參與同學反應熱烈好評不斷！',
    tip: '小撇步：活動結束後記得整理簽到表與成果照片，兩週內繳交成果報告。'
  }
];

function loadTeamMembers() {
  try {
    const raw = localStorage.getItem(TEAM_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.map((name) => String(name).trim()).filter(Boolean);
      }
    }
  } catch (err) {
    void err;
  }
  return DEFAULT_TEAM_MEMBERS.slice();
}

function saveTeamMembers() {
  try {
    localStorage.setItem(TEAM_STORAGE_KEY, JSON.stringify(state.teamMembers));
  } catch (err) {
    void err;
  }
}

function loadSoundPreference() {
  try {
    const raw = localStorage.getItem(SOUND_STORAGE_KEY);
    if (raw === '0') return false;
  } catch (err) {
    void err;
  }
  return true;
}

function saveSoundPreference() {
  try {
    localStorage.setItem(SOUND_STORAGE_KEY, state.soundEnabled ? '1' : '0');
  } catch (err) {
    void err;
  }
}

const state = {
  spriteState: 'welcome',
  activePage: 'overview',
  currentSpec: createEmptySpec(),
  partialParams: {
    date: null,
    venueScope: null,
    headcount: null,
    budget: null,
    eventType: '一般社團活動',
    isOvernight: false,
    durationDays: 1,
    rawPrompt: '',
    rawDateHint: ''
  },
  messages: [],
  plan: null,
  activeFilter: 'all',
  assigneeFilter: 'all',
  teamMembers: loadTeamMembers(),
  formFilter: 'recommended',
  customForms: [],
  expandedTools: {},
  editingTaskId: null,
  isBudgetEditing: false,
  customTaskSeq: 1,
  isSubmitting: false,
  soundEnabled: loadSoundPreference(),
  pokeIndex: 0,
  fortuneIndex: -1,
  cheerTimer: null,
  audioCtx: null,
  calendarYear: new Date().getFullYear(),
  calendarMonth: new Date().getMonth(),
  calendarSelectedDate: formatDateIso(new Date()),
  calendarAssigneeFilter: 'all'
};

const els = {
  topbarContext: document.getElementById('topbarContext'),
  spriteStage: document.getElementById('spriteStage'),
  spriteStateBadge: document.getElementById('spriteStateBadge'),
  spriteStateLabel: document.getElementById('spriteStateLabel'),
  spriteHeadline: document.getElementById('spriteHeadline'),
  spriteBubble: document.getElementById('spriteBubble'),
  drawFortuneBtn: document.getElementById('drawFortuneBtn'),
  soundToggleBtn: document.getElementById('soundToggleBtn'),
  soundToggleLabel: document.getElementById('soundToggleLabel'),
  fortuneCard: document.getElementById('fortuneCard'),
  fortuneRank: document.getElementById('fortuneRank'),
  fortuneCheerTarget: document.getElementById('fortuneCheerTarget'),
  fortuneText: document.getElementById('fortuneText'),
  fortuneTip: document.getElementById('fortuneTip'),
  navMetaOverview: document.getElementById('navMetaOverview'),
  navMetaTasks: document.getElementById('navMetaTasks'),
  navMetaCalendar: document.getElementById('navMetaCalendar'),
  navMetaBudget: document.getElementById('navMetaBudget'),
  navMetaForms: document.getElementById('navMetaForms'),
  navMetaTrace: document.getElementById('navMetaTrace'),
  calendarNoPlanBanner: document.getElementById('calendarNoPlanBanner'),
  calendarPrevMonthBtn: document.getElementById('calendarPrevMonthBtn'),
  calendarNextMonthBtn: document.getElementById('calendarNextMonthBtn'),
  calendarMonthTitle: document.getElementById('calendarMonthTitle'),
  calendarAssigneeFilter: document.getElementById('calendarAssigneeFilter'),
  calendarTodayBtn: document.getElementById('calendarTodayBtn'),
  calendarJumpEventBtn: document.getElementById('calendarJumpEventBtn'),
  calendarDaysGrid: document.getElementById('calendarDaysGrid'),
  calendarSelectedDateTitle: document.getElementById('calendarSelectedDateTitle'),
  calendarSelectedBadges: document.getElementById('calendarSelectedBadges'),
  calendarDayTasksList: document.getElementById('calendarDayTasksList'),
  calendarQuickAddForm: document.getElementById('calendarQuickAddForm'),
  calendarQuickTaskTitle: document.getElementById('calendarQuickTaskTitle'),
  calendarQuickTaskAssignee: document.getElementById('calendarQuickTaskAssignee'),
  sidebarEventSummary: document.getElementById('sidebarEventSummary'),
  sidebarEventTitle: document.getElementById('sidebarEventTitle'),
  sidebarEventMeta: document.getElementById('sidebarEventMeta'),
  missingPanel: document.getElementById('missingPanel'),
  missingCountText: document.getElementById('missingCountText'),
  missingPromptText: document.getElementById('missingPromptText'),
  missingForm: document.getElementById('missingForm'),
  fieldEventType: document.getElementById('fieldEventType'),
  fieldDate: document.getElementById('fieldDate'),
  fieldVenue: document.getElementById('fieldVenue'),
  fieldHeadcount: document.getElementById('fieldHeadcount'),
  fieldBudget: document.getElementById('fieldBudget'),
  statusEventType: document.getElementById('statusEventType'),
  statusDate: document.getElementById('statusDate'),
  statusVenue: document.getElementById('statusVenue'),
  statusHeadcount: document.getElementById('statusHeadcount'),
  statusBudget: document.getElementById('statusBudget'),
  chatLog: document.getElementById('chatLog'),
  turnCounter: document.getElementById('turnCounter'),
  promptForm: document.getElementById('promptForm'),
  promptInput: document.getElementById('promptInput'),
  sendBtn: document.getElementById('sendBtn'),
  resetBtn: document.getElementById('resetBtn'),
  exportBtn: document.getElementById('exportBtn'),
  welcomeView: document.getElementById('welcomeView'),
  workingView: document.getElementById('workingView'),
  workingStatusText: document.getElementById('workingStatusText'),
  workStep1: document.getElementById('workStep1'),
  workStep2: document.getElementById('workStep2'),
  workStep3: document.getElementById('workStep3'),
  resultsView: document.getElementById('resultsView'),
  planSourceMeta: document.getElementById('planSourceMeta'),
  planTitle: document.getElementById('planTitle'),
  planCountdownBadge: document.getElementById('planCountdownBadge'),
  metricDate: document.getElementById('metricDate'),
  metricVenue: document.getElementById('metricVenue'),
  metricHeadcount: document.getElementById('metricHeadcount'),
  metricBudget: document.getElementById('metricBudget'),
  hubTasksStat: document.getElementById('hubTasksStat'),
  hubTasksSub: document.getElementById('hubTasksSub'),
  hubBudgetStat: document.getElementById('hubBudgetStat'),
  hubFormsStat: document.getElementById('hubFormsStat'),
  hubTraceStat: document.getElementById('hubTraceStat'),
  riskSummaryCount: document.getElementById('riskSummaryCount'),
  riskList: document.getElementById('riskList'),
  tasksEmptyState: document.getElementById('tasksEmptyState'),
  tasksWorkspace: document.getElementById('tasksWorkspace'),
  addMemberForm: document.getElementById('addMemberForm'),
  newMemberInput: document.getElementById('newMemberInput'),
  teamRosterGrid: document.getElementById('teamRosterGrid'),
  autoAssignTasksBtn: document.getElementById('autoAssignTasksBtn'),
  resetTeamRosterBtn: document.getElementById('resetTeamRosterBtn'),
  budgetEmptyState: document.getElementById('budgetEmptyState'),
  budgetWorkspace: document.getElementById('budgetWorkspace'),
  traceEmptyState: document.getElementById('traceEmptyState'),
  traceWorkspace: document.getElementById('traceWorkspace'),
  reasoningList: document.getElementById('reasoningList'),
  toolList: document.getElementById('toolList'),
  taskProgressText: document.getElementById('taskProgressText'),
  taskProgressFill: document.getElementById('taskProgressFill'),
  taskList: document.getElementById('taskList'),
  toggleAddTaskBtn: document.getElementById('toggleAddTaskBtn'),
  addTaskForm: document.getElementById('addTaskForm'),
  cancelAddTaskBtn: document.getElementById('cancelAddTaskBtn'),
  newTaskTitle: document.getElementById('newTaskTitle'),
  newTaskDate: document.getElementById('newTaskDate'),
  newTaskAssignee: document.getElementById('newTaskAssignee'),
  newTaskSource: document.getElementById('newTaskSource'),
  newTaskDep: document.getElementById('newTaskDep'),
  newTaskNote: document.getElementById('newTaskNote'),
  budgetBasisText: document.getElementById('budgetBasisText'),
  budgetPerPersonValue: document.getElementById('budgetPerPersonValue'),
  toggleBudgetEditBtn: document.getElementById('toggleBudgetEditBtn'),
  budgetEditToolbar: document.getElementById('budgetEditToolbar'),
  budgetDiffStatus: document.getElementById('budgetDiffStatus'),
  syncTotalBudgetBtn: document.getElementById('syncTotalBudgetBtn'),
  addBudgetRowBtn: document.getElementById('addBudgetRowBtn'),
  rescaleBudgetBtn: document.getElementById('rescaleBudgetBtn'),
  resetBudgetBtn: document.getElementById('resetBudgetBtn'),
  budgetActionTh: document.getElementById('budgetActionTh'),
  budgetActionTf: document.getElementById('budgetActionTf'),
  budgetPercentTotalCell: document.getElementById('budgetPercentTotalCell'),
  budgetTableBody: document.getElementById('budgetTableBody'),
  budgetTotalCell: document.getElementById('budgetTotalCell'),
  formsSubtitle: document.getElementById('formsSubtitle'),
  officialFormsList: document.getElementById('officialFormsList'),
  toggleCustomFormBtn: document.getElementById('toggleCustomFormBtn'),
  customFormAdder: document.getElementById('customFormAdder'),
  cancelCustomFormBtn: document.getElementById('cancelCustomFormBtn'),
  customFormName: document.getElementById('customFormName'),
  customFormUrl: document.getElementById('customFormUrl'),
  customFormList: document.getElementById('customFormList')
};

const OFFICIAL_DOCUMENTS = [
  {
    id: 'activity-application',
    title: '國立臺中科技大學社團舉辦活動申請表',
    categoryTag: '核心申請',
    url: './assets/aistudio/________word___odt__.docx_d837ab33.pdf',
    downloadName: '國立臺中科技大學社團舉辦活動申請表.pdf',
    deadlineSummary: '校內前 10 天／校外前 2 週（旅遊前 3 週）／校際前 1 個月送課指組',
    notes: '含准許通知單；校外活動需檢附企劃書、意外傷害醫療險投保證明、家長同意書與名冊，每晚 9 時前校安回報 (04)2219-5999。',
    evaluate: (params) => {
      if (params.venueScope === '校際') {
        return {
          status: 'required',
          badgeText: '本次必附',
          reason: '本次為校際活動，須於活動前 1 個月備齊計畫書送課指組審核。'
        };
      }
      if (params.venueScope === '校外') {
        const isTrip = params.isOvernight || /旅遊|露營|宿營|外教學/.test(params.eventType || '');
        return {
          status: 'required',
          badgeText: '本次必附',
          reason: isTrip
            ? '本次為校外旅遊／過夜行程，依規章須於出發前 3 週送課指組申請並加保意外險。'
            : '本次為校外活動，須於活動前 2 週提出申請並確認保險與回報機制。'
        };
      }
      return {
        status: 'required',
        badgeText: '本次必附',
        reason: '所有社團活動皆須於活動前 10 天（校內）提出申請並完成核章。'
      };
    }
  },
  {
    id: 'activity-report',
    title: '國立臺中科技大學學生社團活動成果報告書',
    categoryTag: '核銷與結案',
    url: './assets/aistudio/_________.docx_4495a95b.pdf',
    downloadName: '國立臺中科技大學學生社團活動成果報告書.pdf',
    deadlineSummary: '活動結束後 2 週內繳交',
    notes: '格式為 112-1 版成果報告表，活動照片高度須小於 8 公分並加註文字說明；逾期可能影響社團評鑑與補助核銷。',
    evaluate: () => ({
      status: 'required',
      badgeText: '結案必附',
      reason: '活動結束後 2 週內須繳交成果報告書以完成結案備查。'
    })
  },
  {
    id: 'venue-rental',
    title: '國立臺中科技大學活動中心場地借用申請表',
    categoryTag: '場地借用',
    url: './assets/aistudio/____________f4920989.pdf',
    downloadName: '國立臺中科技大學活動中心場地借用申請表.pdf',
    deadlineSummary: '最慢於活動舉辦日前 10 天提出並完成核章',
    notes: '需檢附企劃書並由負責老師及系科主任簽名；3a 會議室與 5b 韻律教室暫停借用；借用音樂廳須請負責老師至總務資訊管理系統線上申請。',
    evaluate: (params) => {
      if (params.venueScope === '校內' || params.venueScope === '校際') {
        return {
          status: 'conditional',
          badgeText: '借用活動中心必附',
          reason: '若本次使用學生活動中心場地，最遲須於活動前 10 天完成負責老師與系科主任簽核送件。'
        };
      }
      return {
        status: 'optional',
        badgeText: '校外通常免附',
        reason: '本次主要於校外舉辦，僅於另有校內集合或行前會借用活動中心時才需填報。'
      };
    }
  },
  {
    id: 'budget-table',
    title: '附件二：社團活動經費預算表',
    categoryTag: '經費預算',
    url: './assets/aistudio/________.docx_9244817e.pdf',
    downloadName: '附件二_社團活動經費預算表.pdf',
    deadlineSummary: '隨活動申請表或企劃書一併檢附（1–21 項明細）',
    notes: '含項目、單位、單價、數量、金額、備註與合計欄位，建議與右側「預算分配試算表」金額對齊後填入。',
    evaluate: (params) => {
      const budget = Number(params.budget) || 0;
      if (budget > 0) {
        return {
          status: 'required',
          badgeText: '本次必附',
          reason: '本次編列總預算 ' + formatCurrency(budget) + '，送件時應附明細預算表供審查。'
        };
      }
      return {
        status: 'optional',
        badgeText: '無編列預算時免附',
        reason: '目前活動總預算為 0 元，若後續新增支出項目再行檢附。'
      };
    }
  },
  {
    id: 'funding-application',
    title: '國立臺中科技大學社團活動經費申請表',
    categoryTag: '經費補助',
    url: './assets/aistudio/_________cff09a3b.pdf',
    downloadName: '國立臺中科技大學社團活動經費申請表.pdf',
    deadlineSummary: '向課指組申請社團補助款時檢附',
    notes: '須填寫社團名稱、輔導老師、申請人、參加人數、申請金額與活動預定支出項目。迎新、送舊、社員大會及社長改選依規章不予補助。',
    evaluate: (params) => {
      const budget = Number(params.budget) || 0;
      const isExcludedType = /迎新|送舊|社員大會|社長改選/.test(params.eventType || '');
      if (isExcludedType) {
        return {
          status: 'ineligible',
          badgeText: '依規章不予補助',
          reason: '課指組補助辦法規定迎新、送舊、社員大會與社長改選不予經費補助，原則免附補助申請表。'
        };
      }
      if (budget === 0) {
        return {
          status: 'optional',
          badgeText: '未申請經費免附',
          reason: '目前未編列活動經費，若不向學校申請補助則無須繳交。'
        };
      }
      return {
        status: 'conditional',
        badgeText: '申請補助時檢附',
        reason: '若本次活動需申請課指組經費補助，請併同預算表於活動前送件申請。'
      };
    }
  },
  {
    id: 'participant-roster',
    title: '參加活動人員名冊',
    categoryTag: '人員名冊',
    url: './assets/aistudio/_________07ec0f71.pdf',
    downloadName: '參加活動人員名冊.pdf',
    deadlineSummary: '校外活動送件與辦理團體保險必備',
    notes: '含活動名稱、人數、社團名稱、負責人與帶隊老師聯絡電話，以及每位成員班級、姓名、出生年月日、住家／手機電話。',
    evaluate: (params) => {
      if (params.venueScope === '校外') {
        return {
          status: 'required',
          badgeText: '本次必附',
          reason: '本次為校外活動（預計 ' + params.headcount + ' 人），須彙整出生年月日與聯絡電話供課指組核備與保險投保。'
        };
      }
      return {
        status: 'optional',
        badgeText: '視需求檢附',
        reason: '校內活動可視簽到與保險需求決定是否造冊，建議仍留存報名名單便於緊急聯繫。'
      };
    }
  },
  {
    id: 'parental-consent',
    title: '家長同意書',
    categoryTag: '校外安全',
    url: './assets/aistudio/______4e780ba6.pdf',
    downloadName: '家長同意書.pdf',
    deadlineSummary: '校外／留宿活動出發前 3 日前收回（未滿 18 歲成員）',
    notes: '雙聯式格式，由家長填寫學生系科年班、活動期間與家長簽章／聯絡電話，活動結束後亦需妥善留存備查。',
    evaluate: (params) => {
      if (params.venueScope === '校外') {
        return {
          status: 'required',
          badgeText: '本次必附',
          reason: '校外或過夜活動依法規須請未滿 18 歲／受規範參與者繳交家長同意書，最晚出發前 3 日收回交課指組核備。'
        };
      }
      return {
        status: 'optional',
        badgeText: '校外／留宿才需檢附',
        reason: '校內非過夜活動無須繳交家長同意書。'
      };
    }
  },
  {
    id: 'bus-license-guide',
    title: '附表一：大客車牌照特徵及適用範圍',
    categoryTag: '租車規範',
    url: './assets/aistudio/_____________9199b72d.pdf',
    downloadName: '附表一_大客車牌照特徵及適用範圍.pdf',
    deadlineSummary: '簽訂租車合約與出發查驗時對照',
    notes: '說明白底綠字（自用）、綠底白字（營業大客車）、紅底白字（遊覽車）、黃底黑字（交通車）之規範；旅遊或校外教學限租用遊覽車及營業用大客車。',
    evaluate: (params) => {
      const isBusLikely = params.venueScope === '校外' && (params.isOvernight || /旅遊|露營|宿營|外教學/.test(params.eventType || ''));
      if (isBusLikely) {
        return {
          status: 'required',
          badgeText: '租車必對照',
          reason: '本次為校外旅遊／過夜活動，租賃遊覽車須依附表一確認為紅底白字遊覽車或綠底白字營業大客車。'
        };
      }
      if (params.venueScope === '校外') {
        return {
          status: 'conditional',
          badgeText: '租用大客車時檢附',
          reason: '若本次校外行程有包車或租用大客車，請於簽約時依本表查驗車牌種類。'
        };
      }
      return {
        status: 'optional',
        badgeText: '校外租車才需檢附',
        reason: '本次為校內活動，無須辦理大客車牌照查驗。'
      };
    }
  },
  {
    id: 'vehicle-safety-checklist',
    title: '附表二：車輛安全檢核項目表',
    categoryTag: '租車安全',
    url: './assets/aistudio/__________04f61ec3.pdf',
    downloadName: '附表二_車輛安全檢核項目表.pdf',
    deadlineSummary: '出發前 3 日由租車公司填妥交學校，出發當日駕駛簽章',
    notes: '採一車一表，檢核車號、出廠年份、定檢、強制險與乘客責任險、安全門、滅火器、擊破器、輪胎胎紋、GPS 與 ADAS 系統。',
    evaluate: (params) => {
      const isBusLikely = params.venueScope === '校外' && (params.isOvernight || /旅遊|露營|宿營|外教學/.test(params.eventType || ''));
      if (isBusLikely) {
        return {
          status: 'required',
          badgeText: '租車必附',
          reason: '本次涉及校外旅遊／過夜包車，請於出發前 3 日請得標遊覽車業者填妥一車一表交回，出發當日再核對簽章。'
        };
      }
      if (params.venueScope === '校外') {
        return {
          status: 'conditional',
          badgeText: '租用大客車時檢附',
          reason: '若本次校外活動包車接駁，出發前 3 日須完成本安全檢核表。'
        };
      }
      return {
        status: 'optional',
        badgeText: '校外租車才需檢附',
        reason: '本次為校內活動且無包車需求，免填車輛安全檢核項目表。'
      };
    }
  }
];

function renderSpriteSvg(mode) {
  if (mode === 'asking') {
    return `
      <svg class="sprite-svg" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="歪頭拿放大鏡與筆記本的活動總管小精靈">
        <g transform="rotate(-5 60 64)">
          <path d="M60 28V16" stroke="#1F2937" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M60 18C60 11 69 9 74 13C70 19 65 21 60 18Z" fill="#2BAE85" stroke="#1F2937" stroke-width="2" stroke-linejoin="round"/>
          <path d="M60 20C58 14 50 12 45 16C48 21 54 23 60 20Z" fill="#86E3C3" stroke="#1F2937" stroke-width="2" stroke-linejoin="round"/>
          <ellipse cx="60" cy="64" rx="28" ry="26" fill="#FFFFFF" stroke="#1F2937" stroke-width="2.4"/>
          <path d="M35 55C37 42 48 38 60 38C72 38 83 42 85 55" fill="#EAF8F3"/>
          <path d="M46 53L53 51" stroke="#1F2937" stroke-width="2" stroke-linecap="round"/>
          <circle cx="50" cy="60" r="3" fill="#1F2937"/>
          <circle cx="71" cy="61" r="3" fill="#1F2937"/>
          <ellipse cx="42" cy="67" rx="4" ry="2.2" fill="#F8B4B4"/>
          <ellipse cx="78" cy="67" rx="4" ry="2.2" fill="#F8B4B4"/>
          <circle cx="61" cy="71" r="2.6" stroke="#1F2937" stroke-width="2" fill="#FFFBEB"/>
        </g>
        <rect x="74" y="68" width="22" height="26" rx="4" fill="#FFFFFF" stroke="#1F2937" stroke-width="2.2"/>
        <line x1="79" y1="76" x2="91" y2="76" stroke="#2BAE85" stroke-width="2" stroke-linecap="round"/>
        <line x1="79" y1="82" x2="89" y2="82" stroke="#9CA3AF" stroke-width="2" stroke-linecap="round"/>
        <line x1="79" y1="88" x2="87" y2="88" stroke="#9CA3AF" stroke-width="2" stroke-linecap="round"/>
        <circle cx="31" cy="70" r="11" fill="#EDF6FD" stroke="#3B9AE1" stroke-width="2.4"/>
        <circle cx="31" cy="70" r="7" fill="#FFFFFF" stroke="#1F2937" stroke-width="1.8"/>
        <line x1="23" y1="78" x2="15" y2="87" stroke="#1F2937" stroke-width="3" stroke-linecap="round"/>
        <text x="93" y="42" fill="#F59E0B" font-size="18" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">?</text>
      </svg>
    `;
  }

  if (mode === 'working') {
    return `
      <svg class="sprite-svg anim-gentle" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="眼睛發亮翻閱行事曆的活動總管小精靈">
        <path d="M60 27V15" stroke="#1F2937" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M60 17C60 10 69 8 74 12C70 18 65 20 60 17Z" fill="#2BAE85" stroke="#1F2937" stroke-width="2" stroke-linejoin="round"/>
        <path d="M60 19C58 13 50 11 45 15C48 20 54 22 60 19Z" fill="#86E3C3" stroke="#1F2937" stroke-width="2" stroke-linejoin="round"/>
        <ellipse cx="60" cy="60" rx="28" ry="25" fill="#FFFFFF" stroke="#1F2937" stroke-width="2.4"/>
        <path d="M35 51C37 39 48 35 60 35C72 35 83 39 85 51" fill="#EDF6FD"/>
        <path d="M48 53L50 58L55 59L50 61L48 66L46 61L41 59L46 58Z" fill="#F59E0B" stroke="#1F2937" stroke-width="1.3" stroke-linejoin="round"/>
        <path d="M72 53L74 58L79 59L74 61L72 66L70 61L65 59L70 58Z" fill="#F59E0B" stroke="#1F2937" stroke-width="1.3" stroke-linejoin="round"/>
        <path d="M54 68C57 72 63 72 66 68" stroke="#1F2937" stroke-width="2" stroke-linecap="round"/>
        <rect x="36" y="74" width="48" height="28" rx="5" fill="#FFFFFF" stroke="#1F2937" stroke-width="2.2"/>
        <rect x="36" y="74" width="48" height="9" rx="3" fill="#3B9AE1" stroke="#1F2937" stroke-width="2"/>
        <line x1="48" y1="71" x2="48" y2="77" stroke="#1F2937" stroke-width="2.2" stroke-linecap="round"/>
        <line x1="72" y1="71" x2="72" y2="77" stroke="#1F2937" stroke-width="2.2" stroke-linecap="round"/>
        <line x1="45" y1="90" x2="56" y2="90" stroke="#2BAE85" stroke-width="2.2" stroke-linecap="round"/>
        <line x1="63" y1="90" x2="75" y2="90" stroke="#9CA3AF" stroke-width="2.2" stroke-linecap="round"/>
        <line x1="45" y1="96" x2="68" y2="96" stroke="#9CA3AF" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M21 38L23 43L28 45L23 47L21 52L19 47L14 45L19 43Z" fill="#3B9AE1"/>
        <path d="M98 33L100 37L104 39L100 41L98 45L96 41L92 39L96 37Z" fill="#2BAE85"/>
      </svg>
    `;
  }

  if (mode === 'ready') {
    return `
      <svg class="sprite-svg" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="舉起小旗子與提醒牌的活動總管小精靈">
        <path d="M60 28V16" stroke="#1F2937" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M60 18C60 11 69 9 74 13C70 19 65 21 60 18Z" fill="#2BAE85" stroke="#1F2937" stroke-width="2" stroke-linejoin="round"/>
        <path d="M60 20C58 14 50 12 45 16C48 21 54 23 60 20Z" fill="#86E3C3" stroke="#1F2937" stroke-width="2" stroke-linejoin="round"/>
        <ellipse cx="60" cy="64" rx="28" ry="26" fill="#FFFFFF" stroke="#1F2937" stroke-width="2.4"/>
        <path d="M35 55C37 42 48 38 60 38C72 38 83 42 85 55" fill="#EAF8F3"/>
        <path d="M45 60C47 56 52 56 54 60" stroke="#1F2937" stroke-width="2.3" stroke-linecap="round"/>
        <path d="M66 60C68 56 73 56 75 60" stroke="#1F2937" stroke-width="2.3" stroke-linecap="round"/>
        <ellipse cx="42" cy="66" rx="4" ry="2.2" fill="#F8B4B4"/>
        <ellipse cx="78" cy="66" rx="4" ry="2.2" fill="#F8B4B4"/>
        <path d="M53 69C56 74 64 74 67 69" stroke="#1F2937" stroke-width="2.2" stroke-linecap="round"/>
        <line x1="25" y1="88" x2="25" y2="34" stroke="#1F2937" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M25 35L45 42L25 50Z" fill="#2BAE85" stroke="#1F2937" stroke-width="2" stroke-linejoin="round"/>
        <line x1="94" y1="90" x2="94" y2="68" stroke="#1F2937" stroke-width="2.4" stroke-linecap="round"/>
        <rect x="82" y="45" width="24" height="24" rx="6" fill="#FFFBEB" stroke="#F59E0B" stroke-width="2.2"/>
        <line x1="94" y1="51" x2="94" y2="59" stroke="#B45309" stroke-width="2.4" stroke-linecap="round"/>
        <circle cx="94" cy="64" r="1.6" fill="#B45309"/>
      </svg>
    `;
  }

  if (mode === 'cheer') {
    return `
      <svg class="sprite-svg anim-hop" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="開心跳躍比讚加油的活動總管小精靈">
        <path d="M60 28V16" stroke="#1F2937" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M60 18C60 11 69 9 74 13C70 19 65 21 60 18Z" fill="#2BAE85" stroke="#1F2937" stroke-width="2" stroke-linejoin="round"/>
        <path d="M60 20C58 14 50 12 45 16C48 21 54 23 60 20Z" fill="#86E3C3" stroke="#1F2937" stroke-width="2" stroke-linejoin="round"/>
        <ellipse cx="60" cy="64" rx="28" ry="26" fill="#FFFFFF" stroke="#1F2937" stroke-width="2.4"/>
        <path d="M35 55C37 42 48 38 60 38C72 38 83 42 85 55" fill="#EAF8F3"/>
        <path d="M44 59C46 54 52 54 54 59" stroke="#1F2937" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M66 59C68 54 74 54 76 59" stroke="#1F2937" stroke-width="2.4" stroke-linecap="round"/>
        <ellipse cx="41" cy="66" rx="4.5" ry="2.5" fill="#F8B4B4"/>
        <ellipse cx="79" cy="66" rx="4.5" ry="2.5" fill="#F8B4B4"/>
        <path d="M51 67C54 75 66 75 69 67Z" fill="#F8B4B4" stroke="#1F2937" stroke-width="2" stroke-linejoin="round"/>
        <path d="M32 62C25 56 22 48 25 41" stroke="#1F2937" stroke-width="2.4" stroke-linecap="round"/>
        <circle cx="25" cy="39" r="4.2" fill="#FFFFFF" stroke="#1F2937" stroke-width="2"/>
        <path d="M88 62C95 56 98 48 95 41" stroke="#1F2937" stroke-width="2.4" stroke-linecap="round"/>
        <circle cx="95" cy="39" r="4.2" fill="#FFFFFF" stroke="#1F2937" stroke-width="2"/>
        <path d="M97 22C97 19.5 100.5 18 102.5 20.5C104.5 18 108 19.5 108 22C108 25.5 102.5 29 102.5 29C102.5 29 97 25.5 97 22Z" fill="#E05A5A"/>
        <path d="M18 24L20 28L24 30L20 32L18 36L16 32L12 30L16 28Z" fill="#F59E0B"/>
        <path d="M102 68L103.5 71L107 72.5L103.5 74L102 77L100.5 74L97 72.5L100.5 71Z" fill="#3B9AE1"/>
      </svg>
    `;
  }

  return `
    <svg class="sprite-svg anim-gentle" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="微笑揮手的活動總管小精靈">
      <path d="M60 28V16" stroke="#1F2937" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M60 18C60 11 69 9 74 13C70 19 65 21 60 18Z" fill="#2BAE85" stroke="#1F2937" stroke-width="2" stroke-linejoin="round"/>
      <path d="M60 20C58 14 50 12 45 16C48 21 54 23 60 20Z" fill="#86E3C3" stroke="#1F2937" stroke-width="2" stroke-linejoin="round"/>
      <ellipse cx="60" cy="65" rx="28" ry="26" fill="#FFFFFF" stroke="#1F2937" stroke-width="2.4"/>
      <path d="M35 56C37 43 48 39 60 39C72 39 83 43 85 56" fill="#EAF8F3"/>
      <circle cx="49" cy="61" r="3" fill="#1F2937"/>
      <circle cx="71" cy="61" r="3" fill="#1F2937"/>
      <ellipse cx="42" cy="67" rx="4" ry="2.2" fill="#F8B4B4"/>
      <ellipse cx="78" cy="67" rx="4" ry="2.2" fill="#F8B4B4"/>
      <path d="M53 70C56 75 64 75 67 70" stroke="#1F2937" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M87 68C94 64 98 55 96 47" stroke="#1F2937" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="96" cy="45" r="4.5" fill="#FFFFFF" stroke="#1F2937" stroke-width="2"/>
      <path d="M102 41C105 43 106 47 104 51" stroke="#2BAE85" stroke-width="2" stroke-linecap="round"/>
      <path d="M33 70C27 72 24 77 25 81" stroke="#1F2937" stroke-width="2.4" stroke-linecap="round"/>
    </svg>
  `;
}

function getSpriteBadgeInfo(mode) {
  const labelMap = {
    welcome: { text: '待機引導中', cls: 'state-welcome' },
    asking: { text: '追問缺漏條件', cls: 'state-asking' },
    working: { text: '檢索規章與運算中', cls: 'state-working' },
    ready: { text: '規劃與預警完成', cls: 'state-ready' },
    cheer: { text: '小精靈打氣中', cls: 'state-cheer' }
  };
  return labelMap[mode] || labelMap.welcome;
}

function applySpriteVisual(mode) {
  els.spriteStage.innerHTML = renderSpriteSvg(mode);
  const info = getSpriteBadgeInfo(mode);
  els.spriteStateBadge.className = 'state-indicator ' + info.cls;
  els.spriteStateLabel.textContent = info.text;
}

function setSpriteState(mode, headline, bubble) {
  if (state.cheerTimer) {
    clearTimeout(state.cheerTimer);
    state.cheerTimer = null;
  }
  state.spriteState = mode;
  applySpriteVisual(mode);
  if (headline) {
    els.spriteHeadline.textContent = headline;
  }
  if (bubble) {
    els.spriteBubble.textContent = bubble;
  }
}

function spawnSpriteConfetti() {
  const existing = els.spriteStage.querySelector('.sprite-confetti-layer');
  if (existing) {
    existing.remove();
  }
  const layer = document.createElement('span');
  layer.className = 'sprite-confetti-layer';
  layer.setAttribute('aria-hidden', 'true');
  for (let i = 1; i <= 8; i += 1) {
    const dot = document.createElement('span');
    dot.className = 'confetti-dot is-' + i;
    layer.appendChild(dot);
  }
  els.spriteStage.appendChild(layer);
  setTimeout(() => {
    if (layer.parentNode) {
      layer.remove();
    }
  }, 820);
}

function playSpriteChime(kind) {
  if (!state.soundEnabled) return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!state.audioCtx) {
      state.audioCtx = new AudioCtx();
    }
    if (state.audioCtx.state === 'suspended') {
      state.audioCtx.resume();
    }
    const ctx = state.audioCtx;
    const now = ctx.currentTime;
    const noteMap = {
      poke: [523.25, 659.25],
      fortune: [523.25, 659.25, 783.99],
      celebrate: [523.25, 659.25, 783.99, 1046.5]
    };
    const notes = noteMap[kind] || noteMap.poke;
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.08);
      gain.gain.setValueAtTime(0.0001, now + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.06, now + idx * 0.08 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.08 + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 0.24);
    });
  } catch (err) {
    void err;
  }
}

function updateSoundToggleUi() {
  if (!els.soundToggleBtn || !els.soundToggleLabel) return;
  els.soundToggleBtn.setAttribute('aria-pressed', state.soundEnabled ? 'true' : 'false');
  els.soundToggleBtn.classList.toggle('is-muted', !state.soundEnabled);
  els.soundToggleLabel.textContent = state.soundEnabled ? '音效：開' : '音效：關';
}

function triggerSpriteCheer(headline, bubble) {
  if (state.cheerTimer) {
    clearTimeout(state.cheerTimer);
    state.cheerTimer = null;
  }
  applySpriteVisual('cheer');
  spawnSpriteConfetti();
  if (headline) {
    els.spriteHeadline.textContent = headline;
  }
  if (bubble) {
    els.spriteBubble.textContent = bubble;
  }
  const restoreMode = state.spriteState;
  state.cheerTimer = setTimeout(() => {
    state.cheerTimer = null;
    applySpriteVisual(restoreMode);
  }, 2400);
}

function handleSpritePoke() {
  const line = SPRITE_POKE_LINES[state.pokeIndex % SPRITE_POKE_LINES.length];
  state.pokeIndex += 1;
  playSpriteChime('poke');
  triggerSpriteCheer(line.headline, line.bubble);
}

function drawFortuneCard() {
  const nextIdx = (state.fortuneIndex + 1) % FORTUNE_CARDS.length;
  state.fortuneIndex = nextIdx;
  const item = FORTUNE_CARDS[nextIdx];
  const targetName = state.teamMembers.length > 0
    ? state.teamMembers[nextIdx % state.teamMembers.length]
    : '全體幹部';
  els.fortuneRank.textContent = item.rank;
  els.fortuneCheerTarget.textContent = '致 ' + targetName;
  els.fortuneText.textContent = item.text;
  els.fortuneTip.textContent = item.tip;
  els.fortuneCard.classList.remove('hidden');
  playSpriteChime('fortune');
  triggerSpriteCheer('抽到「' + item.rank + '」！', '小精靈把好運與打氣送給「' + targetName + '」，籌備一定順順利利！');
}

function formatDateIso(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, '0');
  const d = String(dateObj.getDate()).padStart(2, '0');
  return y + '-' + m + '-' + d;
}

function parseIsoDate(isoStr) {
  const parts = isoStr.split('-').map(Number);
  return new Date(parts[0], parts[1] - 1, parts[2]);
}

function addDays(dateObj, days) {
  const d = new Date(dateObj.getTime());
  d.setDate(d.getDate() + days);
  return d;
}

function addWorkdays(dateObj, workdaysDelta) {
  const d = new Date(dateObj.getTime());
  const step = workdaysDelta >= 0 ? 1 : -1;
  let remaining = Math.abs(workdaysDelta);
  while (remaining > 0) {
    d.setDate(d.getDate() + step);
    const day = d.getDay();
    if (day !== 0 && day !== 6) {
      remaining -= 1;
    }
  }
  return d;
}

function countCalendarDays(fromDate, toDate) {
  const a = new Date(fromDate.getFullYear(), fromDate.getMonth(), fromDate.getDate());
  const b = new Date(toDate.getFullYear(), toDate.getMonth(), toDate.getDate());
  return Math.round((b.getTime() - a.getTime()) / 86400000);
}

function countWorkdays(fromDate, toDate) {
  const start = new Date(fromDate.getFullYear(), fromDate.getMonth(), fromDate.getDate());
  const end = new Date(toDate.getFullYear(), toDate.getMonth(), toDate.getDate());
  if (end <= start) {
    return 0;
  }
  let count = 0;
  const cursor = new Date(start.getTime());
  while (cursor < end) {
    cursor.setDate(cursor.getDate() + 1);
    const day = cursor.getDay();
    if (day !== 0 && day !== 6) {
      count += 1;
    }
  }
  return count;
}

function formatCurrency(num) {
  return 'NT$ ' + Number(num).toLocaleString('zh-TW');
}

function extractSpecLocally(text, currentSpec, todayIso) {
  const base = {
    event_type: currentSpec && currentSpec.event_type ? currentSpec.event_type : null,
    target_date: currentSpec && currentSpec.target_date ? currentSpec.target_date : null,
    headcount: currentSpec && currentSpec.headcount !== null && currentSpec.headcount !== undefined ? currentSpec.headcount : null,
    budget: currentSpec && currentSpec.budget !== null && currentSpec.budget !== undefined ? currentSpec.budget : null,
    venue_type: currentSpec && currentSpec.venue_type ? currentSpec.venue_type : null,
    has_overnight_or_bus: currentSpec && currentSpec.has_overnight_or_bus !== null && currentSpec.has_overnight_or_bus !== undefined ? currentSpec.has_overnight_or_bus : null,
    notes: currentSpec && currentSpec.notes ? currentSpec.notes : ''
  };
  const raw = String(text || '').trim();
  if (!raw) return base;

  if (!base.event_type) {
    const keywords = ['迎新', '茶會', '社博', '擺攤', '講座', '成發', '成果發表', '社遊', '旅遊', '競賽', '研習', '幹部訓練', '幹訓', '送舊', '社員大會', '社長改選'];
    for (const kw of keywords) {
      if (raw.includes(kw)) {
        if (kw === '社博' || kw === '擺攤') {
          base.event_type = '社博擺攤';
        } else if (kw === '成果發表') {
          base.event_type = '成發';
        } else if (kw === '社遊') {
          base.event_type = '旅遊';
        } else if (kw === '幹部訓練' || kw === '幹訓') {
          base.event_type = '研習';
        } else {
          base.event_type = kw;
        }
        break;
      }
    }
  }

  if (!base.target_date) {
    const isoMatch = raw.match(/(20\d{2})[-/](\d{1,2})[-/](\d{1,2})/);
    if (isoMatch) {
      base.target_date = isoMatch[1] + '-' + String(Number(isoMatch[2])).padStart(2, '0') + '-' + String(Number(isoMatch[3])).padStart(2, '0');
    } else {
      const mdMatch = raw.match(/(?:(20\d{2})\s*年\s*)?(\d{1,2})\s*月\s*(\d{1,2})\s*[日號]/);
      if (mdMatch) {
        const ref = todayIso ? parseIsoDate(todayIso) : new Date();
        let y = mdMatch[1] ? Number(mdMatch[1]) : ref.getFullYear();
        const m = Number(mdMatch[2]);
        const d = Number(mdMatch[3]);
        const candidate = new Date(y, m - 1, d);
        if (!mdMatch[1] && candidate < ref) {
          y += 1;
        }
        base.target_date = y + '-' + String(m).padStart(2, '0') + '-' + String(d).padStart(2, '0');
      }
    }
  }

  if (base.headcount === null || base.headcount === undefined) {
    const headMatch = raw.match(/(\d{1,4})\s*(?:人|名|位)/);
    if (headMatch) {
      base.headcount = Number(headMatch[1]);
    }
  }

  if (base.budget === null || base.budget === undefined) {
    const budgetMatch =
      raw.match(/預算[^\d]{0,4}(\d[\d,]*)/) ||
      raw.match(/(\d[\d,]*)\s*(?:元|塊|NTD)/i) ||
      raw.match(/經費[^\d]{0,4}(\d[\d,]*)/);
    if (budgetMatch) {
      base.budget = Number(budgetMatch[1].replace(/,/g, ''));
    }
  }

  if (!base.venue_type) {
    if (/校外|旅遊|社遊|租車|遊覽車|露營|兩天一夜/.test(raw)) {
      base.venue_type = '校外';
    } else if (raw.includes('校際')) {
      base.venue_type = '校際';
    } else if (raw.includes('線上')) {
      base.venue_type = '線上';
    } else if (/校內|活動中心|音樂廳|教室|演講廳/.test(raw)) {
      base.venue_type = '校內';
    }
  }

  if (base.has_overnight_or_bus === null) {
    if (/遊覽車|租車|過夜|住宿|露營|兩天一夜|三天兩夜/.test(raw)) {
      base.has_overnight_or_bus = true;
    }
  }

  return base;
}

function findMissingSpecFields(spec) {
  const missing = [];
  if (!spec.event_type) missing.push('event_type');
  if (!spec.target_date) missing.push('target_date');
  if (spec.headcount === null || spec.headcount === undefined || Number(spec.headcount) <= 0) {
    missing.push('headcount');
  }
  if (spec.budget === null || spec.budget === undefined || Number(spec.budget) < 0 || Number.isNaN(Number(spec.budget))) {
    missing.push('budget');
  }
  if (!spec.venue_type) missing.push('venue_type');
  return missing;
}

function appendChatMessage(role, text) {
  state.messages.push({ role, text });
  els.turnCounter.textContent = state.messages.length + ' 則紀錄';
  if (state.messages.length === 1) {
    els.chatLog.innerHTML = '';
  }
  const item = document.createElement('div');
  item.className = 'chat-item';
  const roleLabel = document.createElement('div');
  roleLabel.className = 'chat-role ' + (role === 'user' ? 'chat-role-user' : 'chat-role-agent');
  roleLabel.textContent = role === 'user' ? '社團幹部' : '活動總管小精靈';
  const body = document.createElement('div');
  body.className = 'chat-text';
  body.textContent = text;
  item.appendChild(roleLabel);
  item.appendChild(body);
  els.chatLog.appendChild(item);
  els.chatLog.scrollTop = els.chatLog.scrollHeight;
}

function ensureSelectOption(selectEl, value) {
  if (!value) return;
  const exists = Array.from(selectEl.options).some((opt) => opt.value === value);
  if (!exists) {
    const opt = document.createElement('option');
    opt.value = value;
    opt.textContent = value;
    selectEl.appendChild(opt);
  }
}

function showMissingPanel(spec, missingFields) {
  els.missingPanel.classList.remove('hidden');
  els.missingCountText.textContent = '需補齊 ' + missingFields.length + ' 項條件';

  const detectedParts = [];
  if (spec.event_type) detectedParts.push('活動類型：' + spec.event_type);
  if (spec.target_date) detectedParts.push('日期：' + spec.target_date);
  if (spec.venue_type) detectedParts.push('場域：' + spec.venue_type);
  if (spec.headcount) detectedParts.push('人數：' + spec.headcount + ' 人');
  if (spec.budget !== null && spec.budget !== undefined) {
    detectedParts.push('預算：' + formatCurrency(spec.budget));
  }

  els.missingPromptText.textContent =
    (detectedParts.length ? '已識別：' + detectedParts.join(' · ') + '。' : '') +
    '請補齊標示橘色底紋的缺漏條件，其餘已自動帶入。';

  const setFieldState = (wrapSelector, inputEl, statusEl, value, isMissing) => {
    const wrap = document.querySelector('[data-field-wrap="' + wrapSelector + '"]');
    if (inputEl.tagName === 'SELECT' && value) {
      ensureSelectOption(inputEl, String(value));
    }
    inputEl.value = value !== null && value !== undefined ? String(value) : '';
    if (isMissing) {
      wrap.classList.add('needs-input');
      statusEl.textContent = '缺漏待補';
      statusEl.className = 'field-status is-missing';
    } else {
      wrap.classList.remove('needs-input');
      statusEl.textContent = '已偵測';
      statusEl.className = 'field-status is-filled';
    }
  };

  const hasEventType = Boolean(spec.event_type);
  const hasDate = Boolean(spec.target_date);
  const hasVenue = Boolean(spec.venue_type);
  const hasHeadcount = spec.headcount !== null && spec.headcount !== undefined && Number(spec.headcount) > 0;
  const hasBudget = spec.budget !== null && spec.budget !== undefined && Number(spec.budget) >= 0;

  setFieldState('eventType', els.fieldEventType, els.statusEventType, spec.event_type, !hasEventType);
  setFieldState('date', els.fieldDate, els.statusDate, spec.target_date, !hasDate);
  setFieldState('venueScope', els.fieldVenue, els.statusVenue, spec.venue_type, !hasVenue);
  setFieldState('headcount', els.fieldHeadcount, els.statusHeadcount, hasHeadcount ? spec.headcount : '', !hasHeadcount);
  setFieldState('budget', els.fieldBudget, els.statusBudget, hasBudget ? spec.budget : '', !hasBudget);

  els.fieldDate.min = formatDateIso(new Date());
  if (!hasEventType) {
    els.fieldEventType.focus();
  } else if (!hasDate) {
    els.fieldDate.focus();
  } else if (!hasVenue) {
    els.fieldVenue.focus();
  } else if (!hasHeadcount) {
    els.fieldHeadcount.focus();
  } else if (!hasBudget) {
    els.fieldBudget.focus();
  }
}

function hideMissingPanel() {
  els.missingPanel.classList.add('hidden');
}

function updateStepper(activeStep, completedCount) {
  const buttons = document.querySelectorAll('.step-btn');
  buttons.forEach((btn) => {
    const step = Number(btn.dataset.step);
    btn.classList.remove('is-active', 'is-done');
    if (step <= completedCount) {
      btn.classList.add('is-done');
    }
    if (step === activeStep) {
      btn.classList.add('is-active');
    }
  });
}

function buildLocalAgentResult(prompt, currentSpec, todayIso) {
  const spec = extractSpecLocally(prompt, currentSpec, todayIso);
  const missing = findMissingSpecFields(spec);
  const questionMap = {
    event_type: '活動類型是什麼（例如：迎新、茶會、社博擺攤、講座、成果發表或校外活動）？',
    target_date: '預計舉辦的日期是哪一天（例如：2027-03-15）？',
    headcount: '預計參加人數大約幾人？',
    budget: '這場活動的預估總預算大約是多少元（若尚未編列可先填 0）？',
    venue_type: '活動主要在「校內」、「校外」還是「校際」辦理？'
  };

  const thoughtSteps = [
    '步驟 1（需求解析）：擷取活動類型=' + (spec.event_type || '未提供') +
      '、目標日期=' + (spec.target_date || '未提供') +
      '、人數=' + (spec.headcount || '未提供') +
      '、預算=' + (spec.budget !== null && spec.budget !== undefined ? spec.budget : '未提供') +
      '、場地類型=' + (spec.venue_type || '未提供') + '。'
  ];

  if (missing.length > 0) {
    thoughtSteps.push('步驟 2（完整性檢核）：偵測到缺漏欄位 ' + JSON.stringify(missing) + '，暫停排程並產生追問。');
    const lines = ['為了幫你精準推算截止日、檢核課指組規章並試算預算，還需要補齊以下資訊：'];
    missing.forEach((f, idx) => {
      lines.push((idx + 1) + '. ' + (questionMap[f] || f));
    });
    return {
      status: 'need_clarification',
      clarification_question: lines.join('\n'),
      missing_fields: missing,
      spec,
      thought_steps: thoughtSteps,
      tool_logs: [],
      tasks: [],
      budget_items: [],
      risk_alerts: []
    };
  }

  const today = parseIsoDate(todayIso);
  const targetDt = parseIsoDate(spec.target_date);
  thoughtSteps.push('步驟 2（完整性檢核）：必要參數已齊全，進入動態工具呼叫與任務拆解。');

  const profile = TYPE_PROFILES[spec.event_type || ''] || DEFAULT_PROFILE;
  const totalBudget = Math.max(0, Math.trunc(Number(spec.budget || 0)));
  let allocated = 0;
  const budgetItems = profile.map((entry, idx) => {
    const amount = idx < profile.length - 1
      ? Math.round(totalBudget * entry.ratio)
      : Math.max(0, totalBudget - allocated);
    if (idx < profile.length - 1) allocated += amount;
    const perHeadHint = spec.headcount > 0 && entry.category === '餐飲茶點' && amount > 0
      ? '（約每人 ' + (amount / spec.headcount).toFixed(1) + ' 元）'
      : '';
    return {
      item_name: entry.item_name,
      category: entry.category,
      ratio: entry.ratio,
      estimated_amount: amount,
      note: entry.note + perHeadHint
    };
  });

  const tasks = [];
  const pushTask = (taskId, title, category, leadDays, dependsOn, sourceType, reference, description, afterEvent) => {
    const dueDt = addDays(targetDt, afterEvent ? leadDays : -leadDays);
    tasks.push({
      task_id: taskId,
      title,
      category,
      due_date: formatDateIso(dueDt),
      lead_time_days: leadDays,
      day_type: 'calendar_days',
      depends_on: dependsOn,
      source_type: sourceType,
      reference,
      description
    });
  };

  pushTask(
    'T1',
    '擬定活動企劃書、經費預算表與徵詢輔導老師同意',
    '活動申請',
    spec.venue_type === '校外' ? 14 : 12,
    [],
    '系統推估建議',
    '社團舉辦活動申請表注意事項 / 學生社團組織及活動要點',
    '系統推估建議：先完成企劃書與預算表，並取得指導老師同意以利後續送件。',
    false
  );

  if (spec.venue_type === '校外') {
    const isGroupTrip = spec.event_type === '旅遊' || Boolean(spec.has_overnight_or_bus);
    pushTask(
      'T2',
      isGroupTrip
        ? '提送校外團體旅遊活動申請表、計畫書、預算表、名冊二份、家長同意書與保險資料'
        : '提送校外活動申請表、計畫書、預算表、名冊、家長同意書與保險資料',
      '活動申請',
      isGroupTrip ? 21 : 14,
      ['T1'],
      '規章明文規定',
      isGroupTrip
        ? '國立臺中科技大學系科辦校外團體旅遊活動申請表 / 學生校外活動安全輔導要點第五點'
        : '社團舉辦活動申請表注意事項 / 學生校外活動安全輔導要點第五點',
      isGroupTrip
        ? '校外團體旅遊活動應於舉辦日 3 週前提出申請，並備齊十年內遊覽車證件、契約書、司機駕照、旅平險、家長同意書及名冊二份。'
        : '校外活動申請表及相關文件應於舉辦日前 2 週提出，並於出發前 1 週送交申請表、計畫、名冊、未成年家長同意書及保險證明（每人保額至少 100 萬元）備查。',
      false
    );
    pushTask(
      'T3',
      '確認校外活動平安保險、未成年家長同意書與租車安全檢核',
      '校外安全',
      3,
      ['T2'],
      '規章明文規定',
      '社團舉辦活動申請表注意事項 / 車輛安全檢核項目表',
      '校外活動須辦妥平安保險並於出發前 3 日送交家長同意書；若租用車輛，得標廠商原則上於出發前三日填妥並簽章車輛安全檢核項目表。',
      false
    );
  } else if (spec.venue_type === '校際') {
    pushTask(
      'T2',
      '提送校際活動申請表、詳細活動計畫書與預算申請書',
      '活動申請',
      30,
      ['T1'],
      '規章明文規定',
      '社團舉辦活動申請表注意事項（校際活動提前1個月提出）',
      '校際活動申請表及相關文件應於舉辦日前 1 個月提出。',
      false
    );
  } else {
    pushTask(
      'T2',
      '提送校內活動申請表、企劃書、預算表與場地借用申請',
      '場地與申請',
      10,
      ['T1'],
      '規章明文規定',
      '社團舉辦活動申請表注意事項 / 活動中心場地借用申請表借用須知',
      '校內活動及活動中心場地借用最慢應於活動舉辦日前 10 天提出，並備齊活動企劃書等相關資料（需負責老師與系科主任簽章）。',
      false
    );
  }

  pushTask(
    'T4',
    '文宣海報送審蓋張貼章並於活動前兩週內張貼',
    '文宣宣傳',
    14,
    ['T1'],
    '規章明文規定',
    '學務處課外活動指導組公佈欄使用暨張貼管理要點第五點',
    '海報須先送管理單位登記並加蓋張貼章；有活動日期之公告或海報張貼期限以活動日起算往前推 2 星期為限，截止日翌日起須拆除。',
    false
  );

  pushTask(
    'T5',
    '採購活動物資、確認場佈時間與行前安全/流程演練',
    '物資與執行',
    3,
    ['T2', 'T4'],
    '系統推估建議',
    '活動中心場地借用申請表注意事項 / 學生校外活動安全輔導要點',
    '系統推估建議：完成物資盤點與場佈時段確認；若涉校外或乘車活動，落實安全須知、天候檢視與逃生演練。',
    false
  );

  pushTask(
    'T6',
    '繳交社團活動成果報告書與合規單據辦理核銷',
    '成果與核銷',
    14,
    ['T5'],
    '規章明文規定',
    '社團舉辦活動申請表注意事項 / 社團活動成果報告書',
    '活動結束後 2 週內應提活動成果表，申請經費補助者需加附合於規定之單據（成果報告照片高度需小於等於 8 公分）。',
    true
  );

  const riskAlerts = [];
  if (spec.event_type && ['迎新', '送舊', '社員大會', '社長改選'].includes(spec.event_type)) {
    riskAlerts.push({
      level: 'warning',
      title: '此類活動依規章不予經費補助',
      detail: '依《國立臺中科技大學學生社團活動經費補助作業要點》第四點，社團之迎新、送舊、社員大會、社長改選及經常性活動列為不予補助項目，需以自籌經費為主。',
      source_type: '規章明文規定',
      reference: '國立臺中科技大學學生社團活動經費補助作業要點 第四點'
    });
  }
  if (spec.venue_type === '校外') {
    riskAlerts.push({
      level: 'critical',
      title: '校外活動保險、家長同意書與晚間九時回報義務',
      detail: '未辦妥參加同學平安保險（意外傷害醫療險）不准出隊且不予補助；未成年家長同意書須於出發前 3 日送交；活動期間負責同學須於每晚 9 時前向校安中心回報（04-2219-5999）。',
      source_type: '規章明文規定',
      reference: '社團舉辦活動申請表注意事項 / 學生校外活動安全輔導要點'
    });
  }
  tasks.forEach((t) => {
    if (t.due_date && !t.title.startsWith('繳交社團活動成果報告書')) {
      const diff = countCalendarDays(today, parseIsoDate(t.due_date));
      if (diff < 0) {
        riskAlerts.push({
          level: 'critical',
          title: '前置時間不足：' + t.title,
          detail: '依推算最晚截止日為 ' + t.due_date + '，已早於參考基準日 ' + todayIso + '（差 ' + Math.abs(diff) + ' 天），建議調整活動日或加快行政簽核。',
          source_type: '系統推估建議',
          reference: 'date_calculator'
        });
      }
    }
  });
  if (totalBudget === 0) {
    riskAlerts.push({
      level: 'info',
      title: '總預算為 0 元或尚未填寫',
      detail: '系統推估建議：若活動有實際支出需求，建議補填預估總預算，以便更精準分配場地/器材、餐飲、文宣與預備金。',
      source_type: '系統推估建議',
      reference: 'budget_estimator'
    });
  }

  thoughtSteps.push('步驟 3（排程與風險檢核）：完成 ' + tasks.length + ' 項任務排程與 ' + riskAlerts.length + ' 則風險預警。');

  const toolLogs = [
    {
      tool_name: 'rag_regulations.search',
      arguments: { query: spec.event_type + ' ' + spec.venue_type, applies_to: spec.event_type, top_k: 6 },
      summary: '離線備援檢索相關課指組規章與表單規範。',
      sources: ['社團舉辦活動申請表注意事項', '國立臺中科技大學學生社團活動經費補助作業要點', '學生校外活動安全輔導要點'],
      raw_output: []
    },
    {
      tool_name: 'budget_estimator.estimate',
      arguments: { event_type: spec.event_type, total_budget: totalBudget, headcount: spec.headcount },
      summary: '依「' + spec.event_type + '」與總預算 ' + totalBudget + ' 元試算 ' + budgetItems.length + ' 項建議分配（系統推估建議）。',
      sources: ['budget_estimator（系統推估建議）'],
      raw_output: budgetItems
    },
    {
      tool_name: 'date_calculator.subtract_days',
      arguments: { target_date: spec.target_date, task_count: tasks.length },
      summary: '以活動日 ' + spec.target_date + ' 為基準推算 ' + tasks.length + ' 項任務截止日。',
      sources: ['date_calculator', '課指組相關規章天數欄位'],
      raw_output: tasks.map((t) => ({ task_id: t.task_id, title: t.title, due_date: t.due_date }))
    }
  ];

  return {
    status: 'ready',
    clarification_question: '',
    missing_fields: [],
    spec,
    thought_steps: thoughtSteps,
    tool_logs: toolLogs,
    tasks,
    budget_items: budgetItems,
    risk_alerts: riskAlerts
  };
}

function formatToolRawOutput(log) {
  if (!log) return '';
  const name = String(log.tool_name || '');
  const raw = log.raw_output;
  if (Array.isArray(raw) && raw.length > 0) {
    if (name.includes('rag_regulations')) {
      return raw.slice(0, 4).map((r) => '【' + (r.law_name || r.title || '') + '】' + (r.summary || '')).join(' ｜ ');
    }
    if (name.includes('budget_estimator')) {
      return raw.map((b) => b.item_name + ' ' + Math.round((Number(b.ratio) || 0) * 100) + '%（' + formatCurrency(b.estimated_amount || 0) + '）').join('、');
    }
    if (name.includes('date_calculator')) {
      return raw.map((d) => (d.task_id || '') + '：' + (d.due_date || '')).join(' ｜ ');
    }
  }
  return log.summary || '';
}

function normalizeAgentResultToPlan(agentResult, sourceEngine, todayIso) {
  const spec = agentResult.spec || {};
  const date = spec.target_date || todayIso;
  const venueScope = spec.venue_type || '校內';
  const eventType = spec.event_type || '一般社團活動';
  const headcount = Math.max(1, Number(spec.headcount) || 1);
  const totalBudget = Math.max(0, Number(spec.budget) || 0);
  const isOvernight = Boolean(spec.has_overnight_or_bus);

  const today = parseIsoDate(todayIso);
  const eventDate = parseIsoDate(date);
  const calendarDays = countCalendarDays(today, eventDate);
  const workdaysLeft = countWorkdays(today, eventDate);
  const perPerson = headcount > 0 ? Math.round(totalBudget / headcount) : 0;

  const computeTiming = (deadlineIso) => {
    if (!deadlineIso) return { offsetLabel: '未定日期', isOverdue: false };
    const targetDt = parseIsoDate(deadlineIso);
    const diffFromToday = countCalendarDays(today, targetDt);
    const diffFromEvent = countCalendarDays(targetDt, eventDate);
    const dLabel = diffFromEvent >= 0 ? '活動前 ' + diffFromEvent + ' 天' : '活動後 ' + Math.abs(diffFromEvent) + ' 天';
    const isOverdue = diffFromToday < 0;
    return {
      offsetLabel: isOverdue ? dLabel + ' · 已逾基準日' : dLabel,
      isOverdue
    };
  };

  const reasoningSteps = (agentResult.thought_steps || []).map((step, idx) => {
    if (step && typeof step === 'object') {
      return { title: step.title || ('步驟 ' + (idx + 1)), detail: step.detail || '' };
    }
    const str = String(step || '');
    const m = str.match(/^(步驟\s*\d+[^：:]*)[：:]\s*(.*)$/);
    if (m) {
      return { title: m[1].trim(), detail: m[2].trim() };
    }
    return { title: '思考步驟 ' + String(idx + 1).padStart(2, '0'), detail: str };
  });

  const toolCalls = (agentResult.tool_logs || []).map((log) => ({
    name: log.tool_name || 'tool',
    summary: log.summary || '',
    input: typeof log.arguments === 'string' ? log.arguments : JSON.stringify(log.arguments || {}),
    output: formatToolRawOutput(log),
    sources: Array.isArray(log.sources) && log.sources.length > 0 ? log.sources : ['課指組規章檢索結果']
  }));

  const tasks = (agentResult.tasks || []).map((t, idx) => {
    const due = t.due_date || date;
    const timing = computeTiming(due);
    const depends = Array.isArray(t.depends_on) && t.depends_on.length > 0 ? t.depends_on.join('、') : '無前置依賴';
    const catPrefix = t.category ? '[' + t.category + '] ' : '';
    const refSuffix = t.reference ? '（依據：' + t.reference + '）' : '';
    return {
      id: t.task_id || ('T' + (idx + 1)),
      title: t.title || '待辦項目',
      deadline: due,
      offsetLabel: timing.offsetLabel,
      isOverdue: timing.isOverdue,
      sourceType: t.source_type === '規章明文規定' ? 'regulation' : 'suggestion',
      dependency: depends,
      note: catPrefix + (t.description || '') + refSuffix,
      assignee: t.assignee ? String(t.assignee) : '',
      completed: false
    };
  });
  tasks.sort((a, b) => a.deadline.localeCompare(b.deadline));

  const budgetItems = (agentResult.budget_items || []).map((b) => ({
    category: b.item_name ? (b.item_name + '（' + b.category + '）') : (b.category || '其他'),
    percentage: Math.round((Number(b.ratio) || 0) * 100),
    amount: Math.max(0, Number(b.estimated_amount) || 0),
    note: b.note || ''
  }));
  const allocatedTotal = budgetItems.reduce((acc, item) => acc + item.amount, 0);

  const rawAlerts = Array.isArray(agentResult.risk_alerts) ? agentResult.risk_alerts : [];
  const risks = rawAlerts.map((a) => {
    const mappedLevel = a.level === 'critical' ? 'high' : a.level === 'warning' ? 'medium' : 'info';
    const levelLabel = a.level === 'critical' ? '高優先警示' : a.level === 'warning' ? '規章與執行注意' : '補充提醒';
    return {
      level: mappedLevel,
      severityText: (a.source_type || '系統提醒') + ' · ' + levelLabel,
      title: a.title || '注意事項',
      description: a.detail || '',
      action: a.reference || '請依國立臺中科技大學課指組最新公告辦理'
    };
  });

  if (risks.length === 0) {
    risks.push({
      level: 'info',
      severityText: '合規狀態良好',
      title: '籌備時程與規章檢核均符合基準',
      description: '目前距離活動尚有 ' + calendarDays + ' 天（' + workdaysLeft + ' 個工作天），各項課指組行政申辦皆在可行範圍內。',
      action: '依循下方待辦時程表準時送審，並保留活動當日合法單據以便核銷結案。'
    });
  }

  const titlePrefix = venueScope + (isOvernight ? '過夜／乘車' : '');
  const eventTitle = titlePrefix + eventType + '籌備計畫';

  return {
    sourceEngine,
    eventTitle,
    params: {
      date,
      venueScope,
      eventType,
      headcount,
      budget: totalBudget,
      isOvernight,
      calendarDays,
      workdaysLeft,
      perPerson
    },
    reasoningSteps,
    toolCalls,
    tasks,
    budgetAllocation: {
      basis: '依「' + eventType + '」活動類型試算（系統推估建議），可點擊右側「編輯預算」自行微調項目與金額',
      total: allocatedTotal,
      perPerson,
      items: budgetItems
    },
    risks,
    matchedRules: agentResult.matched_rules || []
  };
}

async function callAgentPlanApi(prompt, spec, todayIso) {
  const payload = {
    prompt: prompt || '',
    spec: spec || null,
    today: todayIso
  };

  if (typeof window !== 'undefined' && window.location.hostname.endsWith('.github.io')) {
    return {
      agentResult: buildLocalAgentResult(prompt, spec, todayIso),
      sourceEngine: 'local-simulation'
    };
  }

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 12000);
    const response = await fetch('/api/plan', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal
    });
    clearTimeout(timer);

    if (response.ok) {
      const data = await response.json();
      if (data && (data.status === 'need_clarification' || data.status === 'ready')) {
        return {
          agentResult: data,
          sourceEngine: 'agent-api'
        };
      }
    }
  } catch (err) {
    void err;
  }

  return {
    agentResult: buildLocalAgentResult(prompt, spec, todayIso),
    sourceEngine: 'local-simulation'
  };
}

function setActivePage(pageId) {
  const target = PAGE_TITLES[pageId] ? pageId : 'overview';
  state.activePage = target;

  document.querySelectorAll('.workspace-page').forEach((section) => {
    section.classList.toggle('hidden', section.dataset.page !== target);
  });

  document.querySelectorAll('.nav-page-btn').forEach((btn) => {
    const isMatch = btn.dataset.pageTarget === target;
    btn.classList.toggle('active', isMatch);
    btn.setAttribute('aria-selected', String(isMatch));
  });

  if (els.topbarContext) {
    els.topbarContext.textContent = '社團籌備工作台 · ' + PAGE_TITLES[target];
  }
}

function updateWorkspaceChrome() {
  const hasPlan = Boolean(state.plan);
  if (els.tasksEmptyState) els.tasksEmptyState.classList.toggle('hidden', hasPlan);
  if (els.tasksWorkspace) els.tasksWorkspace.classList.toggle('hidden', !hasPlan);
  if (els.budgetEmptyState) els.budgetEmptyState.classList.toggle('hidden', hasPlan);
  if (els.budgetWorkspace) els.budgetWorkspace.classList.toggle('hidden', !hasPlan);
  if (els.traceEmptyState) els.traceEmptyState.classList.toggle('hidden', hasPlan);
  if (els.traceWorkspace) els.traceWorkspace.classList.toggle('hidden', !hasPlan);
  if (els.sidebarEventSummary) els.sidebarEventSummary.classList.toggle('hidden', !hasPlan);

  if (!hasPlan) {
    if (els.navMetaOverview) {
      els.navMetaOverview.textContent = state.spriteState === 'asking' ? '追問中' : '待機中';
    }
    if (els.navMetaTasks) els.navMetaTasks.textContent = '—';
    if (els.navMetaCalendar) els.navMetaCalendar.textContent = (state.calendarMonth + 1) + ' 月';
    if (els.navMetaBudget) els.navMetaBudget.textContent = '—';
    if (els.navMetaForms) els.navMetaForms.textContent = OFFICIAL_DOCUMENTS.length + ' 份';
    if (els.navMetaTrace) els.navMetaTrace.textContent = '—';
    return;
  }

  const tasks = state.plan.tasks;
  const doneCount = tasks.filter((t) => t.completed).length;
  const assignedCount = tasks.filter((t) => Boolean(t.assignee)).length;
  const recommendedCount = OFFICIAL_DOCUMENTS.filter((doc) => {
    const res = doc.evaluate(state.plan.params);
    return res.status === 'required' || res.status === 'conditional';
  }).length;

  if (els.navMetaOverview) els.navMetaOverview.textContent = '已規劃';
  if (els.navMetaTasks) els.navMetaTasks.textContent = doneCount + '/' + tasks.length;
  if (els.navMetaCalendar && state.plan.params.date) {
    const evDate = parseIsoDate(state.plan.params.date);
    els.navMetaCalendar.textContent = (evDate.getMonth() + 1) + '/' + evDate.getDate();
  }
  if (els.navMetaBudget) els.navMetaBudget.textContent = formatCurrency(state.plan.budgetAllocation.total);
  if (els.navMetaForms) els.navMetaForms.textContent = recommendedCount + '/' + OFFICIAL_DOCUMENTS.length;
  if (els.navMetaTrace) els.navMetaTrace.textContent = state.plan.toolCalls.length + ' 工具';

  if (els.sidebarEventTitle) els.sidebarEventTitle.textContent = state.plan.eventTitle;
  if (els.sidebarEventMeta) {
    els.sidebarEventMeta.textContent =
      state.plan.params.date + ' · ' + state.plan.params.headcount + ' 人 · ' + formatCurrency(state.plan.params.budget);
  }

  if (els.hubTasksStat) els.hubTasksStat.textContent = doneCount + ' / ' + tasks.length + ' 項完成';
  if (els.hubTasksSub) {
    els.hubTasksSub.textContent = '已指派負責人 ' + assignedCount + ' 項 · 點擊進行分工 →';
  }
  if (els.hubBudgetStat) els.hubBudgetStat.textContent = formatCurrency(state.plan.budgetAllocation.total);
  if (els.hubFormsStat) els.hubFormsStat.textContent = '建議檢附 ' + recommendedCount + ' 份';
  if (els.hubTraceStat) els.hubTraceStat.textContent = state.plan.toolCalls.length + ' 項檢索依據';
}

function renderPlan(plan) {
  state.plan = plan;
  state.plan.budgetAllocation.defaultItems = plan.budgetAllocation.items.map((item) => ({ ...item }));
  state.expandedTools = { 0: true };
  state.activeFilter = 'all';
  state.assigneeFilter = 'all';
  state.calendarAssigneeFilter = 'all';
  state.formFilter = 'recommended';
  state.editingTaskId = null;
  state.isBudgetEditing = false;
  els.addTaskForm.classList.add('hidden');
  els.newTaskDate.value = plan.params.date;

  if (plan.params.date) {
    const evDate = parseIsoDate(plan.params.date);
    state.calendarYear = evDate.getFullYear();
    state.calendarMonth = evDate.getMonth();
    state.calendarSelectedDate = plan.params.date;
  }

  els.welcomeView.classList.add('hidden');
  els.workingView.classList.add('hidden');
  els.resultsView.classList.remove('hidden');
  els.exportBtn.disabled = false;

  els.planSourceMeta.textContent =
    (plan.sourceEngine === 'agent-api' ? '臺中科大課指組 AI Agent 引擎' : '課指組規章離線模擬引擎') +
    ' · 基準日期 ' + formatDateIso(new Date());
  els.planTitle.textContent = plan.eventTitle;

  const days = plan.params.calendarDays;
  const workdays = plan.params.workdaysLeft;
  els.planCountdownBadge.className = 'countdown-box ' + (days < 14 ? 'is-urgent' : days < 28 ? 'is-tight' : 'is-safe');
  els.planCountdownBadge.textContent = days >= 0
    ? '距離活動 ' + days + ' 天（' + workdays + ' 工作天）'
    : '活動日期已過 ' + Math.abs(days) + ' 天';

  els.metricDate.textContent = plan.params.date;
  els.metricVenue.textContent = plan.params.venueScope + (plan.params.isOvernight ? '・過夜／乘車' : '');
  els.metricHeadcount.textContent = plan.params.headcount + ' 人';
  els.metricBudget.textContent = formatCurrency(plan.params.budget);

  renderRisks(plan.risks);
  renderReasoning(plan.reasoningSteps);
  renderTools(plan.toolCalls);
  renderTeamRoster();
  renderTasks();
  renderCalendar();
  renderBudget(plan.budgetAllocation);
  renderOfficialDocuments();
  updateWorkspaceChrome();
  updateStepper(4, 4);
}

function renderRisks(risks) {
  els.riskSummaryCount.textContent = risks.length + ' 項提醒';
  els.riskList.innerHTML = '';

  const iconSvg = (level) => {
    if (level === 'high') {
      return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>';
    }
    if (level === 'medium') {
      return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>';
    }
    return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>';
  };

  risks.forEach((risk) => {
    const item = document.createElement('div');
    item.className = 'risk-item level-' + risk.level;
    item.innerHTML = `
      <div class="risk-icon" aria-hidden="true">${iconSvg(risk.level)}</div>
      <div class="risk-content">
        <div class="risk-title-row">
          <span class="risk-severity-label">${risk.severityText}</span>
          <h3 class="risk-title"></h3>
        </div>
        <p class="risk-desc"></p>
        <p class="risk-action"></p>
      </div>
    `;
    item.querySelector('.risk-title').textContent = risk.title;
    item.querySelector('.risk-desc').textContent = risk.description;
    item.querySelector('.risk-action').textContent = '依據／建議：' + risk.action;
    els.riskList.appendChild(item);
  });
}

function renderReasoning(steps) {
  els.reasoningList.innerHTML = '';
  steps.forEach((step, idx) => {
    const li = document.createElement('li');
    li.className = 'reasoning-item';
    li.innerHTML = `
      <div class="reasoning-index">${String(idx + 1).padStart(2, '0')}</div>
      <div>
        <h3 class="reasoning-title"></h3>
        <p class="reasoning-detail"></p>
      </div>
    `;
    li.querySelector('.reasoning-title').textContent = step.title;
    li.querySelector('.reasoning-detail').textContent = step.detail;
    els.reasoningList.appendChild(li);
  });
}

function renderTools(tools) {
  els.toolList.innerHTML = '';
  tools.forEach((tool, idx) => {
    const isExpanded = Boolean(state.expandedTools[idx]);
    const card = document.createElement('div');
    card.className = 'tool-item';

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'tool-toggle';
    btn.setAttribute('aria-expanded', String(isExpanded));
    btn.innerHTML = `
      <div class="tool-head-left">
        <span class="tool-code"></span>
        <span class="tool-summary"></span>
      </div>
      <span class="tool-chevron">${isExpanded ? '收合來源 ▲' : '展開依據 ▼'}</span>
    `;
    btn.querySelector('.tool-code').textContent = tool.name;
    btn.querySelector('.tool-summary').textContent = tool.summary;

    const body = document.createElement('div');
    body.className = 'tool-body' + (isExpanded ? '' : ' hidden');
    body.innerHTML = `
      <div class="tool-kv">
        <div class="tool-k">呼叫參數</div>
        <div class="tool-v tool-input-text"></div>
      </div>
      <div class="tool-kv">
        <div class="tool-k">運算結果</div>
        <div class="tool-v tool-output-text"></div>
      </div>
      <div class="tool-kv">
        <div class="tool-k">依據來源</div>
        <ul class="tool-sources"></ul>
      </div>
    `;
    body.querySelector('.tool-input-text').textContent = tool.input;
    body.querySelector('.tool-output-text').textContent = tool.output;
    const ul = body.querySelector('.tool-sources');
    tool.sources.forEach((src) => {
      const li = document.createElement('li');
      li.textContent = src;
      ul.appendChild(li);
    });

    btn.addEventListener('click', () => {
      const next = !state.expandedTools[idx];
      state.expandedTools[idx] = next;
      btn.setAttribute('aria-expanded', String(next));
      btn.querySelector('.tool-chevron').textContent = next ? '收合來源 ▲' : '展開依據 ▼';
      body.classList.toggle('hidden', !next);
    });

    card.appendChild(btn);
    card.appendChild(body);
    els.toolList.appendChild(card);
  });
}

function computeTaskTiming(deadlineIso) {
  if (!state.plan || !deadlineIso) {
    return { offsetLabel: '未定日期', isOverdue: false };
  }
  const today = parseIsoDate(formatDateIso(new Date()));
  const eventDate = parseIsoDate(state.plan.params.date);
  const targetDate = parseIsoDate(deadlineIso);
  const diffFromToday = countCalendarDays(today, targetDate);
  const diffFromEvent = countCalendarDays(targetDate, eventDate);
  const dLabel = diffFromEvent >= 0 ? '活動前 ' + diffFromEvent + ' 天' : '活動後 ' + Math.abs(diffFromEvent) + ' 天';
  const isOverdue = diffFromToday < 0;
  return {
    offsetLabel: isOverdue ? dLabel + ' · 已逾基準日' : dLabel,
    isOverdue
  };
}

function getSourceLabel(sourceType) {
  if (sourceType === 'regulation') return '規章明文規定';
  if (sourceType === 'custom') return '幹部自訂';
  return '系統推估建議';
}

function getSourceBadgeClass(sourceType) {
  if (sourceType === 'regulation') return 'badge-regulation';
  if (sourceType === 'custom') return 'badge-custom';
  return 'badge-suggestion';
}

function populateAssigneeSelect(selectEl, selectedValue) {
  if (!selectEl) return;
  const currentVal = selectedValue ? String(selectedValue) : '';
  selectEl.innerHTML = '';

  const emptyOpt = document.createElement('option');
  emptyOpt.value = '';
  emptyOpt.textContent = '未指派';
  selectEl.appendChild(emptyOpt);

  state.teamMembers.forEach((member) => {
    const opt = document.createElement('option');
    opt.value = member;
    opt.textContent = member;
    selectEl.appendChild(opt);
  });

  if (currentVal && !state.teamMembers.includes(currentVal)) {
    const extraOpt = document.createElement('option');
    extraOpt.value = currentVal;
    extraOpt.textContent = currentVal;
    selectEl.appendChild(extraOpt);
  }

  selectEl.value = currentVal;
}

function suggestAssigneeForTask(task) {
  const members = state.teamMembers;
  if (members.length === 0) return '';
  const text = (task.title || '') + ' ' + (task.note || '');
  const pickByKeyword = (patterns) => members.find((m) => patterns.some((p) => m.includes(p)));

  if (/預算|經費|單據|核銷|領據|保險|退費/.test(text)) {
    return pickByKeyword(['總務', '財務', '出納', '會計']) || members[0];
  }
  if (/海報|文宣|張貼|宣傳|美宣|成果報告/.test(text)) {
    return pickByKeyword(['美宣', '宣傳', '設計', '公關']) || members[0];
  }
  if (/器材|場佈|場地|車輛|遊覽車|安全檢核|演練/.test(text)) {
    return pickByKeyword(['器材', '場器', '生輔', '機動']) || members[0];
  }
  if (/活動申請|企劃書|計畫書|名冊|家長同意書|回報/.test(text)) {
    return pickByKeyword(['總召', '社長', '副召', '執秘', '文書']) || members[0];
  }
  return pickByKeyword(['活動', '企劃', '總召']) || members[0];
}

function renderTeamRoster() {
  if (!els.teamRosterGrid) return;
  const tasks = state.plan ? state.plan.tasks : [];

  if (
    state.assigneeFilter !== 'all' &&
    state.assigneeFilter !== 'unassigned' &&
    !state.teamMembers.includes(state.assigneeFilter)
  ) {
    state.assigneeFilter = 'all';
  }

  els.teamRosterGrid.innerHTML = '';

  const createRosterChip = (filterKey, label, countText, removable) => {
    const chip = document.createElement('div');
    chip.className = 'roster-chip' + (state.assigneeFilter === filterKey ? ' is-active' : '');

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'roster-filter-btn';

    const nameSpan = document.createElement('span');
    nameSpan.textContent = label;
    const countSpan = document.createElement('span');
    countSpan.className = 'roster-count tabular';
    countSpan.textContent = countText;

    btn.appendChild(nameSpan);
    btn.appendChild(countSpan);
    btn.addEventListener('click', () => {
      state.assigneeFilter = filterKey;
      renderTeamRoster();
      renderTasks();
    });
    chip.appendChild(btn);

    if (removable) {
      const removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.className = 'roster-remove-btn';
      removeBtn.setAttribute('aria-label', '移除人員 ' + label);
      removeBtn.textContent = '×';
      removeBtn.addEventListener('click', () => {
        state.teamMembers = state.teamMembers.filter((m) => m !== label);
        saveTeamMembers();
        if (state.plan) {
          state.plan.tasks.forEach((t) => {
            if (t.assignee === label) {
              t.assignee = '';
            }
          });
        }
        if (state.assigneeFilter === label) {
          state.assigneeFilter = 'all';
        }
        renderTeamRoster();
        renderTasks();
      });
      chip.appendChild(removeBtn);
    }

    return chip;
  };

  const totalDone = tasks.filter((t) => t.completed).length;
  els.teamRosterGrid.appendChild(
    createRosterChip('all', '全部成員', totalDone + '/' + tasks.length, false)
  );

  const unassignedCount = tasks.filter((t) => !t.assignee).length;
  els.teamRosterGrid.appendChild(
    createRosterChip('unassigned', '未指派', unassignedCount + ' 項', false)
  );

  state.teamMembers.forEach((member) => {
    const memberTasks = tasks.filter((t) => t.assignee === member);
    const memberDone = memberTasks.filter((t) => t.completed).length;
    els.teamRosterGrid.appendChild(
      createRosterChip(member, member, memberDone + '/' + memberTasks.length, true)
    );
  });

  if (els.newTaskAssignee) {
    populateAssigneeSelect(els.newTaskAssignee, els.newTaskAssignee.value);
  }
}

function renderTasks() {
  if (!state.plan) return;
  const tasks = state.plan.tasks;
  const doneCount = tasks.filter((t) => t.completed).length;
  const pct = tasks.length ? Math.round((doneCount / tasks.length) * 100) : 0;
  els.taskProgressText.textContent = '已完成 ' + doneCount + ' / ' + tasks.length + ' 項';
  els.taskProgressFill.style.width = pct + '%';

  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.filter === state.activeFilter);
  });

  const filtered = tasks.filter((t) => {
    let matchesSource = true;
    if (state.activeFilter === 'regulation') matchesSource = t.sourceType === 'regulation';
    else if (state.activeFilter === 'suggestion') matchesSource = t.sourceType === 'suggestion';
    else if (state.activeFilter === 'custom') matchesSource = t.sourceType === 'custom';
    else if (state.activeFilter === 'pending') matchesSource = !t.completed;

    let matchesAssignee = true;
    if (state.assigneeFilter === 'unassigned') matchesAssignee = !t.assignee;
    else if (state.assigneeFilter !== 'all') matchesAssignee = t.assignee === state.assigneeFilter;

    return matchesSource && matchesAssignee;
  });

  els.taskList.innerHTML = '';
  if (filtered.length === 0) {
    const emptyMsg = document.createElement('div');
    emptyMsg.className = 'chat-empty';
    emptyMsg.textContent = '目前篩選條件下沒有符合的待辦項目，可切換上方成員或分類檢視。';
    els.taskList.appendChild(emptyMsg);
    updateWorkspaceChrome();
    return;
  }

  filtered.forEach((task) => {
    if (state.editingTaskId === task.id) {
      const editRow = document.createElement('form');
      editRow.className = 'task-row is-editing';
      editRow.innerHTML = `
        <div class="inline-editor-grid">
          <div class="form-field inline-span-2">
            <label class="field-label">任務標題</label>
            <input type="text" name="title" class="field-input" required />
          </div>
          <div class="form-field">
            <label class="field-label">截止日期</label>
            <input type="date" name="deadline" class="field-input" required />
          </div>
          <div class="form-field">
            <label class="field-label">指派負責人</label>
            <select name="assignee" class="field-input"></select>
          </div>
          <div class="form-field">
            <label class="field-label">來源分類</label>
            <select name="sourceType" class="field-input">
              <option value="regulation">規章明文規定</option>
              <option value="suggestion">系統推估建議</option>
              <option value="custom">幹部自訂</option>
            </select>
          </div>
          <div class="form-field">
            <label class="field-label">前置依賴</label>
            <input type="text" name="dependency" class="field-input" />
          </div>
          <div class="form-field inline-span-2">
            <label class="field-label">補充說明</label>
            <input type="text" name="note" class="field-input" />
          </div>
        </div>
        <div class="inline-editor-actions task-edit-actions">
          <button type="button" class="btn btn-secondary btn-sm task-cancel-edit">取消</button>
          <button type="submit" class="btn btn-primary btn-sm">儲存變更</button>
        </div>
      `;
      editRow.querySelector('[name="title"]').value = task.title;
      editRow.querySelector('[name="deadline"]').value = task.deadline;
      populateAssigneeSelect(editRow.querySelector('[name="assignee"]'), task.assignee || '');
      editRow.querySelector('[name="sourceType"]').value = task.sourceType;
      editRow.querySelector('[name="dependency"]').value = task.dependency;
      editRow.querySelector('[name="note"]').value = task.note;

      editRow.querySelector('.task-cancel-edit').addEventListener('click', () => {
        state.editingTaskId = null;
        renderTasks();
      });

      editRow.addEventListener('submit', (e) => {
        e.preventDefault();
        const nextTitle = editRow.querySelector('[name="title"]').value.trim();
        const nextDate = editRow.querySelector('[name="deadline"]').value;
        if (!nextTitle || !nextDate) return;
        task.title = nextTitle;
        task.deadline = nextDate;
        task.assignee = editRow.querySelector('[name="assignee"]').value || '';
        task.sourceType = editRow.querySelector('[name="sourceType"]').value;
        task.dependency = editRow.querySelector('[name="dependency"]').value.trim() || '無前置依賴';
        task.note = editRow.querySelector('[name="note"]').value.trim() || '幹部自訂執行項目';
        const timing = computeTaskTiming(nextDate);
        task.offsetLabel = timing.offsetLabel;
        task.isOverdue = timing.isOverdue;
        state.plan.tasks.sort((a, b) => a.deadline.localeCompare(b.deadline));
        state.editingTaskId = null;
        renderTeamRoster();
        renderTasks();
      });

      els.taskList.appendChild(editRow);
      return;
    }

    const row = document.createElement('div');
    row.className = 'task-row' + (task.completed ? ' is-done' : '');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'task-checkbox';
    checkbox.checked = task.completed;
    checkbox.setAttribute('aria-label', '完成 ' + task.title);
    checkbox.addEventListener('change', () => {
      task.completed = checkbox.checked;
      renderTeamRoster();
      renderTasks();
      if (checkbox.checked && state.plan) {
        const doneCount = state.plan.tasks.filter((item) => item.completed).length;
        const totalCount = state.plan.tasks.length;
        const owner = task.assignee || '幹部團隊';
        playSpriteChime('celebrate');
        if (totalCount > 0 && doneCount === totalCount) {
          triggerSpriteCheer(
            '太棒了！全部 ' + totalCount + ' 項籌備任務達成！',
            '全體幹部表現滿分，活動一切準備就緒，安心迎接精彩活動吧！'
          );
        } else {
          triggerSpriteCheer(
            '太好了！「' + owner + '」完成一項進度',
            '已完成「' + task.title + '」（目前進度 ' + doneCount + ' / ' + totalCount + '），離活動完美開跑又近一步！'
          );
        }
      }
    });

    const dateCol = document.createElement('div');
    dateCol.className = 'task-date-col';
    const dateVal = document.createElement('span');
    dateVal.className = 'task-date tabular';
    dateVal.textContent = task.deadline;
    const offsetVal = document.createElement('span');
    offsetVal.className = 'task-offset' + (task.isOverdue ? ' is-overdue' : '');
    offsetVal.textContent = task.offsetLabel;
    dateCol.appendChild(dateVal);
    dateCol.appendChild(offsetVal);

    const mainCol = document.createElement('div');
    mainCol.className = 'task-main';
    const titleLine = document.createElement('div');
    titleLine.className = 'task-title-line';
    const titleSpan = document.createElement('span');
    titleSpan.className = 'task-title';
    titleSpan.textContent = task.title;
    const badgeSpan = document.createElement('span');
    badgeSpan.className = 'source-badge ' + getSourceBadgeClass(task.sourceType);
    badgeSpan.textContent = getSourceLabel(task.sourceType);
    titleLine.appendChild(titleSpan);
    titleLine.appendChild(badgeSpan);

    const metaDiv = document.createElement('div');
    metaDiv.className = 'task-meta';
    metaDiv.textContent = '前置依賴：' + task.dependency + ' · ' + task.note;

    mainCol.appendChild(titleLine);
    mainCol.appendChild(metaDiv);

    const assigneeCol = document.createElement('div');
    assigneeCol.className = 'task-assignee-col';
    const assigneeSelect = document.createElement('select');
    assigneeSelect.className = 'task-assignee-select' + (task.assignee ? ' is-assigned' : '');
    assigneeSelect.setAttribute('aria-label', '指派「' + task.title + '」負責人');
    populateAssigneeSelect(assigneeSelect, task.assignee || '');
    assigneeSelect.addEventListener('change', () => {
      task.assignee = assigneeSelect.value || '';
      renderTeamRoster();
      renderTasks();
    });
    assigneeCol.appendChild(assigneeSelect);

    const actionsCol = document.createElement('div');
    actionsCol.className = 'task-actions';
    const editBtn = document.createElement('button');
    editBtn.type = 'button';
    editBtn.className = 'row-icon-btn';
    editBtn.textContent = '編輯';
    editBtn.addEventListener('click', () => {
      state.editingTaskId = task.id;
      renderTasks();
    });
    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'row-icon-btn is-danger';
    delBtn.textContent = '刪除';
    delBtn.addEventListener('click', () => {
      state.plan.tasks = state.plan.tasks.filter((t) => t.id !== task.id);
      if (state.editingTaskId === task.id) {
        state.editingTaskId = null;
      }
      renderTeamRoster();
      renderTasks();
    });
    actionsCol.appendChild(editBtn);
    actionsCol.appendChild(delBtn);

    row.appendChild(checkbox);
    row.appendChild(dateCol);
    row.appendChild(mainCol);
    row.appendChild(assigneeCol);
    row.appendChild(actionsCol);
    els.taskList.appendChild(row);
  });

  renderCalendar();
  updateWorkspaceChrome();
}

function getEventDateSet() {
  const set = new Set();
  if (!state.plan || !state.plan.params || !state.plan.params.date) return set;
  const start = parseIsoDate(state.plan.params.date);
  const days = Math.max(1, Number(state.plan.params.durationDays) || 1);
  for (let i = 0; i < days; i += 1) {
    set.add(formatDateIso(addDays(start, i)));
  }
  return set;
}

function populateCalendarAssigneeFilter() {
  if (!els.calendarAssigneeFilter) return;
  const prev = state.calendarAssigneeFilter || 'all';
  els.calendarAssigneeFilter.innerHTML = '';
  const allOpt = document.createElement('option');
  allOpt.value = 'all';
  allOpt.textContent = '全部人員';
  els.calendarAssigneeFilter.appendChild(allOpt);

  const unOpt = document.createElement('option');
  unOpt.value = 'unassigned';
  unOpt.textContent = '僅未指派';
  els.calendarAssigneeFilter.appendChild(unOpt);

  state.teamMembers.forEach((member) => {
    const opt = document.createElement('option');
    opt.value = member;
    opt.textContent = member;
    els.calendarAssigneeFilter.appendChild(opt);
  });

  const valid = prev === 'all' || prev === 'unassigned' || state.teamMembers.includes(prev);
  state.calendarAssigneeFilter = valid ? prev : 'all';
  els.calendarAssigneeFilter.value = state.calendarAssigneeFilter;
}

function getFilteredCalendarTasks() {
  if (!state.plan) return [];
  const filterVal = state.calendarAssigneeFilter || 'all';
  return state.plan.tasks.filter((t) => {
    if (filterVal === 'unassigned') return !t.assignee;
    if (filterVal !== 'all') return t.assignee === filterVal;
    return true;
  });
}

function renderCalendarDayDetail() {
  if (!els.calendarSelectedDateTitle || !els.calendarDayTasksList) return;
  const iso = state.calendarSelectedDate || formatDateIso(new Date());
  const dateObj = parseIsoDate(iso);
  const weekdays = ['日', '一', '二', '三', '四', '五', '六'];
  els.calendarSelectedDateTitle.textContent = iso + '（週' + weekdays[dateObj.getDay()] + '）';

  const todayIso = formatDateIso(new Date());
  const eventDates = getEventDateSet();
  els.calendarSelectedBadges.innerHTML = '';

  if (iso === todayIso) {
    const badge = document.createElement('span');
    badge.className = 'calendar-day-badge is-today';
    badge.textContent = '今日';
    els.calendarSelectedBadges.appendChild(badge);
  }
  if (eventDates.has(iso)) {
    const badge = document.createElement('span');
    badge.className = 'calendar-day-badge is-event';
    badge.textContent = '活動日';
    els.calendarSelectedBadges.appendChild(badge);
  }

  const tasks = getFilteredCalendarTasks().filter((t) => t.deadline === iso);
  els.calendarDayTasksList.innerHTML = '';

  if (tasks.length === 0) {
    const emptyDiv = document.createElement('div');
    emptyDiv.className = 'chat-empty';
    emptyDiv.textContent = state.plan
      ? (eventDates.has(iso)
        ? '這一天是活動正式舉辦日！目前無額外截止待辦，可在下方直接新增當日檢核項目。'
        : '這一天沒有排定的籌備任務截止，可在下方直接新增此日待辦。')
      : '這一天尚無排定事項，建立活動後將自動顯示各階段申請截止日。';
    els.calendarDayTasksList.appendChild(emptyDiv);
  } else {
    tasks.forEach((task) => {
      const card = document.createElement('div');
      card.className = 'calendar-task-item' + (task.completed ? ' is-done' : '');

      const top = document.createElement('div');
      top.className = 'calendar-task-top';

      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.className = 'task-checkbox';
      cb.checked = task.completed;
      cb.setAttribute('aria-label', '完成 ' + task.title);
      cb.addEventListener('change', () => {
        task.completed = cb.checked;
        renderTeamRoster();
        renderTasks();
        if (cb.checked && state.plan) {
          const doneCount = state.plan.tasks.filter((item) => item.completed).length;
          const totalCount = state.plan.tasks.length;
          const owner = task.assignee || '幹部團隊';
          playSpriteChime('celebrate');
          if (totalCount > 0 && doneCount === totalCount) {
            triggerSpriteCheer(
              '太棒了！全部 ' + totalCount + ' 項籌備任務達成！',
              '全體幹部表現滿分，活動一切準備就緒，安心迎接精彩活動吧！'
            );
          } else {
            triggerSpriteCheer(
              '太好了！「' + owner + '」完成一項進度',
              '已完成「' + task.title + '」（目前進度 ' + doneCount + ' / ' + totalCount + '），離活動完美開跑又近一步！'
            );
          }
        }
      });

      const info = document.createElement('div');
      info.className = 'calendar-task-info';
      const title = document.createElement('div');
      title.className = 'calendar-task-title';
      title.textContent = task.title;
      const meta = document.createElement('div');
      meta.className = 'calendar-task-meta';
      meta.textContent = task.offsetLabel + ' · ' + task.note;
      info.appendChild(title);
      info.appendChild(meta);

      top.appendChild(cb);
      top.appendChild(info);

      const foot = document.createElement('div');
      foot.className = 'calendar-task-foot';

      const tag = document.createElement('span');
      tag.className = 'source-badge ' + getSourceBadgeClass(task.sourceType);
      tag.textContent = getSourceLabel(task.sourceType);

      const sel = document.createElement('select');
      sel.className = 'task-assignee-select' + (task.assignee ? ' is-assigned' : '');
      sel.setAttribute('aria-label', '指派「' + task.title + '」負責人');
      populateAssigneeSelect(sel, task.assignee || '');
      sel.addEventListener('change', () => {
        task.assignee = sel.value || '';
        renderTeamRoster();
        renderTasks();
      });

      foot.appendChild(tag);
      foot.appendChild(sel);

      card.appendChild(top);
      card.appendChild(foot);
      els.calendarDayTasksList.appendChild(card);
    });
  }

  if (els.calendarQuickAddForm) {
    els.calendarQuickAddForm.classList.toggle('hidden', !state.plan);
    if (state.plan && els.calendarQuickTaskAssignee) {
      populateAssigneeSelect(els.calendarQuickTaskAssignee, els.calendarQuickTaskAssignee.value || '');
    }
  }
}

function renderCalendar() {
  if (!els.calendarDaysGrid || !els.calendarMonthTitle) return;
  const hasPlan = Boolean(state.plan);
  if (els.calendarNoPlanBanner) {
    els.calendarNoPlanBanner.classList.toggle('hidden', hasPlan);
  }
  if (els.calendarJumpEventBtn) {
    els.calendarJumpEventBtn.classList.toggle('hidden', !hasPlan);
  }

  populateCalendarAssigneeFilter();

  const year = state.calendarYear;
  const month = state.calendarMonth;
  els.calendarMonthTitle.textContent = year + ' 年 ' + (month + 1) + ' 月';

  const firstDay = new Date(year, month, 1);
  const startOffset = firstDay.getDay();
  const gridStart = new Date(year, month, 1 - startOffset);
  const todayIso = formatDateIso(new Date());
  const eventDates = getEventDateSet();
  const tasks = getFilteredCalendarTasks();

  const taskMap = {};
  tasks.forEach((t) => {
    if (!taskMap[t.deadline]) {
      taskMap[t.deadline] = [];
    }
    taskMap[t.deadline].push(t);
  });

  els.calendarDaysGrid.innerHTML = '';

  for (let i = 0; i < 42; i += 1) {
    const cellDate = addDays(gridStart, i);
    const iso = formatDateIso(cellDate);
    const isCurrentMonth = cellDate.getMonth() === month;
    const isToday = iso === todayIso;
    const isEventDay = eventDates.has(iso);
    const isSelected = iso === state.calendarSelectedDate;
    const dayTasks = taskMap[iso] || [];

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'calendar-day-cell' +
      (isCurrentMonth ? '' : ' is-outside') +
      (isToday ? ' is-today' : '') +
      (isEventDay ? ' is-event-day' : '') +
      (isSelected ? ' is-selected' : '');
    btn.setAttribute('aria-label', iso + (isEventDay ? ' 活動日' : '') + '，' + dayTasks.length + ' 項任務');

    const top = document.createElement('div');
    top.className = 'calendar-day-top';

    const num = document.createElement('span');
    num.className = 'calendar-day-num tabular';
    num.textContent = String(cellDate.getDate());
    top.appendChild(num);

    if (isEventDay) {
      const evBadge = document.createElement('span');
      evBadge.className = 'calendar-day-badge is-event';
      evBadge.textContent = '活動日';
      top.appendChild(evBadge);
    } else if (isToday) {
      const tdBadge = document.createElement('span');
      tdBadge.className = 'calendar-day-badge is-today';
      tdBadge.textContent = '今日';
      top.appendChild(tdBadge);
    }

    btn.appendChild(top);

    if (dayTasks.length > 0) {
      const itemsWrap = document.createElement('div');
      itemsWrap.className = 'calendar-cell-items';
      dayTasks.slice(0, 2).forEach((t) => {
        const chip = document.createElement('span');
        chip.className = 'calendar-chip is-' + (t.sourceType || 'custom') + (t.completed ? ' is-done' : '');
        chip.textContent = (t.assignee ? '[' + t.assignee + '] ' : '') + t.title;
        itemsWrap.appendChild(chip);
      });
      if (dayTasks.length > 2) {
        const more = document.createElement('span');
        more.className = 'calendar-more-tag tabular';
        more.textContent = '+' + (dayTasks.length - 2) + ' 項';
        itemsWrap.appendChild(more);
      }
      btn.appendChild(itemsWrap);
    }

    btn.addEventListener('click', () => {
      state.calendarSelectedDate = iso;
      if (!isCurrentMonth) {
        state.calendarYear = cellDate.getFullYear();
        state.calendarMonth = cellDate.getMonth();
      }
      renderCalendar();
    });

    els.calendarDaysGrid.appendChild(btn);
  }

  renderCalendarDayDetail();
}

function updateBudgetSummaryIndicators() {
  if (!state.plan) return;
  const budgetData = state.plan.budgetAllocation;
  const items = budgetData.items;
  const currentSum = items.reduce((acc, item) => acc + Math.max(0, Number(item.amount) || 0), 0);
  const targetTotal = Math.max(0, Number(state.plan.params.budget) || 0);
  const headcount = Math.max(1, Number(state.plan.params.headcount) || 1);
  const perPerson = Math.round(currentSum / headcount);
  const pctSum = items.reduce((acc, item) => acc + (Number(item.percentage) || 0), 0);

  budgetData.total = currentSum;
  budgetData.perPerson = perPerson;

  els.budgetPerPersonValue.textContent = formatCurrency(perPerson) + ' / 人';
  els.budgetTotalCell.textContent = formatCurrency(currentSum);
  els.budgetPercentTotalCell.textContent = pctSum + '%';

  const diff = currentSum - targetTotal;
  if (diff === 0) {
    els.budgetDiffStatus.className = 'budget-diff-status is-match';
    els.budgetDiffStatus.textContent = '目前分配總額與原訂總預算 ' + formatCurrency(targetTotal) + ' 完全相符';
    els.syncTotalBudgetBtn.classList.add('hidden');
  } else if (diff > 0) {
    els.budgetDiffStatus.className = 'budget-diff-status is-over';
    els.budgetDiffStatus.textContent = '目前配置 ' + formatCurrency(currentSum) + '（較原訂預算超出 ' + formatCurrency(diff) + '）';
    els.syncTotalBudgetBtn.classList.remove('hidden');
  } else {
    els.budgetDiffStatus.className = 'budget-diff-status is-under';
    els.budgetDiffStatus.textContent = '目前配置 ' + formatCurrency(currentSum) + '（尚餘 ' + formatCurrency(Math.abs(diff)) + ' 未分配）';
    els.syncTotalBudgetBtn.classList.remove('hidden');
  }
}

function recalculatePercentagesFromAmounts() {
  if (!state.plan) return;
  const items = state.plan.budgetAllocation.items;
  const sum = items.reduce((acc, item) => acc + Math.max(0, Number(item.amount) || 0), 0);
  if (sum <= 0) {
    items.forEach((item) => {
      item.percentage = 0;
    });
    return;
  }
  let assigned = 0;
  items.forEach((item, idx) => {
    if (idx === items.length - 1) {
      item.percentage = Math.max(0, 100 - assigned);
    } else {
      const pct = Math.round((Math.max(0, Number(item.amount) || 0) / sum) * 100);
      item.percentage = pct;
      assigned += pct;
    }
  });
}

function renderBudget(budgetData) {
  els.budgetBasisText.textContent = budgetData.basis;
  const isEditing = state.isBudgetEditing;

  els.toggleBudgetEditBtn.textContent = isEditing ? '完成編輯' : '編輯預算';
  els.toggleBudgetEditBtn.className = 'btn btn-sm ' + (isEditing ? 'btn-primary' : 'btn-secondary');
  els.budgetEditToolbar.classList.toggle('hidden', !isEditing);
  els.budgetActionTh.classList.toggle('hidden', !isEditing);
  els.budgetActionTf.classList.toggle('hidden', !isEditing);

  els.budgetTableBody.innerHTML = '';

  budgetData.items.forEach((item, idx) => {
    const tr = document.createElement('tr');
    if (!isEditing) {
      tr.innerHTML = `
        <td>
          <div class="budget-cat-name"></div>
          <div class="budget-mini-bar" aria-hidden="true">
            <div class="budget-mini-fill"></div>
          </div>
        </td>
        <td class="budget-note"></td>
        <td class="num-col tabular">${item.percentage}%</td>
        <td class="num-col tabular">${formatCurrency(item.amount)}</td>
      `;
      tr.querySelector('.budget-cat-name').textContent = item.category;
      tr.querySelector('.budget-note').textContent = item.note;
      tr.querySelector('.budget-mini-fill').style.width = Math.min(100, Math.max(0, item.percentage)) + '%';
      els.budgetTableBody.appendChild(tr);
      return;
    }

    tr.innerHTML = `
      <td>
        <input type="text" class="table-input budget-cat-input" aria-label="預算科目名稱" />
      </td>
      <td>
        <input type="text" class="table-input budget-note-input" aria-label="預算分配說明" />
      </td>
      <td class="num-col">
        <input type="number" min="0" max="100" step="1" class="table-input table-pct-input" aria-label="預算佔比百分比" />
      </td>
      <td class="num-col">
        <input type="number" min="0" step="100" class="table-input table-num-input" aria-label="預算金額" />
      </td>
      <td class="action-col">
        <button type="button" class="row-icon-btn is-danger budget-del-btn">刪除</button>
      </td>
    `;

    const catInput = tr.querySelector('.budget-cat-input');
    const noteInput = tr.querySelector('.budget-note-input');
    const pctInput = tr.querySelector('.table-pct-input');
    const amtInput = tr.querySelector('.table-num-input');
    const delBtn = tr.querySelector('.budget-del-btn');

    catInput.value = item.category;
    noteInput.value = item.note;
    pctInput.value = item.percentage;
    amtInput.value = item.amount;
    delBtn.disabled = budgetData.items.length <= 1;

    catInput.addEventListener('input', () => {
      item.category = catInput.value;
    });

    noteInput.addEventListener('input', () => {
      item.note = noteInput.value;
    });

    pctInput.addEventListener('input', () => {
      const nextPct = Math.max(0, Number(pctInput.value) || 0);
      item.percentage = nextPct;
      const baseTotal = Math.max(0, Number(state.plan.params.budget) || 0);
      item.amount = Math.round((baseTotal * nextPct) / 100);
      amtInput.value = item.amount;
      updateBudgetSummaryIndicators();
    });

    amtInput.addEventListener('input', () => {
      item.amount = Math.max(0, Number(amtInput.value) || 0);
      recalculatePercentagesFromAmounts();
      const allPctInputs = els.budgetTableBody.querySelectorAll('.table-pct-input');
      budgetData.items.forEach((entry, i) => {
        if (allPctInputs[i]) {
          allPctInputs[i].value = entry.percentage;
        }
      });
      updateBudgetSummaryIndicators();
    });

    delBtn.addEventListener('click', () => {
      if (budgetData.items.length <= 1) return;
      budgetData.items.splice(idx, 1);
      recalculatePercentagesFromAmounts();
      renderBudget(budgetData);
    });

    els.budgetTableBody.appendChild(tr);
  });

  updateBudgetSummaryIndicators();
  updateWorkspaceChrome();
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function executeAgentPipeline(promptText, specToSend) {
  if (state.isSubmitting) return;
  state.isSubmitting = true;
  els.sendBtn.disabled = true;

  try {
    hideMissingPanel();
    els.welcomeView.classList.add('hidden');
    els.resultsView.classList.add('hidden');
    els.workingView.classList.remove('hidden');

    setSpriteState(
      'working',
      '正在解析需求並呼叫課指組規章檢索...',
      '我正在分析活動條件，若資訊完整將立即呼叫 rag_regulations、date_calculator 與 budget_estimator！'
    );
    updateStepper(1, 0);

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const stepMs = reducedMotion ? 40 : 180;
    const todayIso = formatDateIso(new Date());

    els.workStep1.textContent = '執行中';
    els.workStep1.className = 'working-state is-running';
    els.workStep2.textContent = '等待中';
    els.workStep2.className = 'working-state';
    els.workStep3.textContent = '等待中';
    els.workStep3.className = 'working-state';
    els.workingStatusText.textContent = '步驟 1/3：正在解析需求並檢索課指組規章條文...';

    const apiPromise = callAgentPlanApi(promptText, specToSend, todayIso);
    const [{ agentResult, sourceEngine }] = await Promise.all([apiPromise, delay(stepMs)]);

    state.currentSpec = agentResult.spec || createEmptySpec();

    if (agentResult.status === 'need_clarification') {
      els.workingView.classList.add('hidden');
      els.resultsView.classList.add('hidden');
      els.welcomeView.classList.remove('hidden');
      els.exportBtn.disabled = true;
      updateStepper(1, 0);

      const askBubble = agentResult.clarification_question || '還需要補齊部分條件，請協助填寫下方缺漏欄位！';
      setSpriteState('asking', '還差一點條件就能開始規劃喔！', askBubble);
      appendChatMessage('agent', askBubble);
      showMissingPanel(state.currentSpec, agentResult.missing_fields || []);
      setActivePage('overview');
      updateWorkspaceChrome();
      return;
    }

    els.workStep1.textContent = '完成';
    els.workStep1.className = 'working-state is-complete';
    els.workStep2.textContent = '執行中';
    els.workStep2.className = 'working-state is-running';
    updateStepper(2, 1);
    els.workingStatusText.textContent = '步驟 2/3：正在執行 date_calculator 推算規章截止日與送件死線...';
    await delay(stepMs);

    els.workStep2.textContent = '完成';
    els.workStep2.className = 'working-state is-complete';
    els.workStep3.textContent = '執行中';
    els.workStep3.className = 'working-state is-running';
    updateStepper(3, 2);
    els.workingStatusText.textContent = '步驟 3/3：正在執行 budget_estimator 試算預算並彙整風險預警...';
    await delay(stepMs);

    els.workStep3.textContent = '完成';
    els.workStep3.className = 'working-state is-complete';

    const plan = normalizeAgentResultToPlan(agentResult, sourceEngine, todayIso);
    renderPlan(plan);

    const highCount = plan.risks.filter((r) => r.level === 'high').length;
    const warnCount = plan.risks.filter((r) => r.level === 'medium').length;
    const readyBubble = highCount > 0
      ? '規劃完成了！已產出 ' + plan.tasks.length + ' 項時程待辦與預算表，請先留意「風險預警提醒」中的 ' + highCount + ' 項紅色高優先警示，並可切換左側分頁指派負責人！'
      : warnCount > 0
        ? '規劃完成了！已產出 ' + plan.tasks.length + ' 項待辦時程與預算分配，請留意 ' + warnCount + ' 項規章提醒，並可切換至「待辦與人員分工」分頁指派負責人。'
        : '規劃完成了！已產出 ' + plan.tasks.length + ' 項時程待辦與預算分配，歡迎切換左側分頁指派任務負責人、編修預算或下載官方 PDF。';

    setSpriteState('ready', '規劃完成！可切換分頁進行分工與編修', readyBubble);
    appendChatMessage('agent', readyBubble);
    updateWorkspaceChrome();
  } finally {
    state.isSubmitting = false;
    els.sendBtn.disabled = false;
  }
}

function handleUserSubmission(text) {
  const cleaned = text.trim();
  if (!cleaned || state.isSubmitting) return;

  if (state.spriteState !== 'asking') {
    state.currentSpec = createEmptySpec();
  }
  state.currentSpec.notes = state.currentSpec.notes
    ? state.currentSpec.notes + '\n' + cleaned
    : cleaned;

  appendChatMessage('user', cleaned);
  executeAgentPipeline(cleaned, state.currentSpec);
}

function escapeDocHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildDocumentExport(plan) {
  const assignedMap = {};
  plan.tasks.forEach((t) => {
    const key = t.assignee || '未指派';
    if (!assignedMap[key]) {
      assignedMap[key] = { total: 0, done: 0 };
    }
    assignedMap[key].total += 1;
    if (t.completed) {
      assignedMap[key].done += 1;
    }
  });

  const totalPct = plan.budgetAllocation.items.reduce(
    (acc, item) => acc + (Number(item.percentage) || 0),
    0
  );

  const recommendedDocs = OFFICIAL_DOCUMENTS
    .map((doc) => ({ doc, evalResult: doc.evaluate(plan.params) }))
    .filter((entry) => entry.evalResult.status === 'required' || entry.evalResult.status === 'conditional');

  const riskRows = plan.risks.map((r) => `
    <tr>
      <td><strong>[${escapeDocHtml(r.severityText)}] ${escapeDocHtml(r.title)}</strong></td>
      <td>${escapeDocHtml(r.description)}</td>
      <td>${escapeDocHtml(r.action)}</td>
    </tr>
  `).join('');

  const taskRows = plan.tasks.map((t) => {
    const statusText = t.completed ? '已完成' : '待處理';
    const tag = getSourceLabel(t.sourceType);
    const owner = t.assignee || '未指派';
    return `
      <tr>
        <td class="col-center">${escapeDocHtml(statusText)}</td>
        <td><strong>${escapeDocHtml(t.deadline)}</strong><br><span class="muted">${escapeDocHtml(t.offsetLabel)}</span></td>
        <td><strong>${escapeDocHtml(t.title)}</strong><br><span class="muted">前置：${escapeDocHtml(t.dependency)}｜${escapeDocHtml(t.note)}</span></td>
        <td class="col-center">${escapeDocHtml(tag)}</td>
        <td class="col-center">${escapeDocHtml(owner)}</td>
      </tr>
    `;
  }).join('');

  const memberRows = Object.keys(assignedMap).map((member) => `
    <tr>
      <td><strong>${escapeDocHtml(member)}</strong></td>
      <td class="col-center">${assignedMap[member].total} 項</td>
      <td class="col-center">${assignedMap[member].done} 項</td>
      <td class="col-center">${assignedMap[member].total - assignedMap[member].done} 項</td>
    </tr>
  `).join('');

  const budgetRows = plan.budgetAllocation.items.map((item) => `
    <tr>
      <td>${escapeDocHtml(item.category)}</td>
      <td class="col-right">${escapeDocHtml(item.percentage)}%</td>
      <td class="col-right">${escapeDocHtml(formatCurrency(item.amount))}</td>
      <td>${escapeDocHtml(item.note)}</td>
    </tr>
  `).join('');

  const docRows = recommendedDocs.map(({ doc, evalResult }) => `
    <tr>
      <td><strong>${escapeDocHtml(doc.title)}</strong></td>
      <td class="col-center">${escapeDocHtml(evalResult.badgeText)}</td>
      <td>${escapeDocHtml(doc.deadlineSummary)}</td>
      <td>${escapeDocHtml(evalResult.reason)}</td>
    </tr>
  `).join('');

  const toolSections = plan.toolCalls.map((tc) => `
    <div class="tool-block">
      <p class="tool-name">${escapeDocHtml(tc.name)}</p>
      <p class="tool-summary">${escapeDocHtml(tc.summary)}</p>
      <ul>
        ${tc.sources.map((s) => `<li>${escapeDocHtml(s)}</li>`).join('')}
      </ul>
    </div>
  `).join('');

  return `<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40" lang="zh-Hant">
<head>
  <meta charset="utf-8">
  <title>${escapeDocHtml(plan.eventTitle)} 籌備計畫表</title>
  <style>
    body { font-family: "Microsoft JhengHei", "PingFang TC", "Noto Sans TC", sans-serif; color: #1f2937; font-size: 11pt; line-height: 1.6; margin: 24pt; }
    h1 { font-size: 18pt; color: #166534; border-bottom: 2pt solid #2bae85; padding-bottom: 6pt; margin-bottom: 12pt; }
    h2 { font-size: 13pt; color: #1f2937; margin-top: 18pt; margin-bottom: 8pt; border-left: 4pt solid #2bae85; padding-left: 8pt; }
    p { margin: 4pt 0; }
    table { width: 100%; border-collapse: collapse; margin-top: 6pt; margin-bottom: 12pt; font-size: 10pt; }
    th, td { border: 1px solid #cbd5e1; padding: 6pt 8pt; vertical-align: top; text-align: left; }
    th { background-color: #eef7f4; color: #1f2937; font-weight: bold; }
    tfoot td { background-color: #f8fafc; font-weight: bold; }
    .col-center { text-align: center; white-space: nowrap; }
    .col-right { text-align: right; white-space: nowrap; }
    .muted { color: #6b7280; font-size: 9pt; }
    .summary-table th { width: 110pt; }
    .tool-block { border: 1px solid #d8e6e2; padding: 8pt 10pt; margin-bottom: 8pt; background-color: #f8faf9; }
    .tool-name { font-weight: bold; color: #1d4ed8; margin: 0 0 2pt 0; }
    .tool-summary { margin: 0 0 4pt 0; }
    ul { margin: 4pt 0 0 16pt; padding: 0; }
    li { margin-bottom: 2pt; }
  </style>
</head>
<body>
  <h1>${escapeDocHtml(plan.eventTitle)} — 活動籌備計畫表</h1>

  <table class="summary-table">
    <tbody>
      <tr>
        <th>活動日期</th>
        <td>${escapeDocHtml(plan.params.date)}（距離今日 ${plan.params.calendarDays} 天 ／ ${plan.params.workdaysLeft} 工作天）</td>
        <th>活動場域</th>
        <td>${escapeDocHtml(plan.params.venueScope)}${plan.params.isOvernight ? '（過夜行程）' : ''}</td>
      </tr>
      <tr>
        <th>預計人數</th>
        <td>${plan.params.headcount} 人</td>
        <th>總預算</th>
        <td>${escapeDocHtml(formatCurrency(plan.params.budget))}（人均約 ${escapeDocHtml(formatCurrency(plan.params.perPerson))}）</td>
      </tr>
    </tbody>
  </table>

  <h2>一、風險預警提醒</h2>
  <table>
    <thead>
      <tr>
        <th>預警項目</th>
        <th>說明</th>
        <th>建議處置</th>
      </tr>
    </thead>
    <tbody>
      ${riskRows}
    </tbody>
  </table>

  <h2>二、待辦清單與時程表</h2>
  <table>
    <thead>
      <tr>
        <th class="col-center">狀態</th>
        <th>截止日期</th>
        <th>任務內容與備註</th>
        <th class="col-center">來源依據</th>
        <th class="col-center">負責人</th>
      </tr>
    </thead>
    <tbody>
      ${taskRows}
    </tbody>
  </table>

  <h2>三、人員任務分工統計</h2>
  <table>
    <thead>
      <tr>
        <th>人員／組別</th>
        <th class="col-center">總任務數</th>
        <th class="col-center">已完成</th>
        <th class="col-center">待處理</th>
      </tr>
    </thead>
    <tbody>
      ${memberRows}
    </tbody>
  </table>

  <h2>四、預算分配試算表</h2>
  <p class="muted">${escapeDocHtml(plan.budgetAllocation.basis)}</p>
  <table>
    <thead>
      <tr>
        <th>預算科目</th>
        <th class="col-right">佔比</th>
        <th class="col-right">預估金額</th>
        <th>分配說明</th>
      </tr>
    </thead>
    <tbody>
      ${budgetRows}
    </tbody>
    <tfoot>
      <tr>
        <td>合計</td>
        <td class="col-right">${totalPct}%</td>
        <td class="col-right">${escapeDocHtml(formatCurrency(plan.budgetAllocation.total))}</td>
        <td>人均約 ${escapeDocHtml(formatCurrency(plan.budgetAllocation.perPerson))}</td>
      </tr>
    </tfoot>
  </table>

  <h2>五、應檢附官方文件清單</h2>
  <table>
    <thead>
      <tr>
        <th>文件名稱</th>
        <th class="col-center">檢附判定</th>
        <th>繳交期限</th>
        <th>判斷說明</th>
      </tr>
    </thead>
    <tbody>
      ${docRows}
    </tbody>
  </table>

  <h2>六、規章與工具檢索依據</h2>
  ${toolSections}
</body>
</html>`;
}

function isSafeHttpUrl(raw) {
  try {
    const parsed = new URL(raw);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch (err) {
    void err;
    return false;
  }
}

function renderOfficialDocuments() {
  if (!els.officialFormsList) return;
  const params = state.plan
    ? state.plan.params
    : {
        venueScope: '校內',
        eventType: '一般社團活動',
        budget: 0,
        headcount: 0,
        isOvernight: false
      };

  const evaluated = OFFICIAL_DOCUMENTS.map((doc) => ({
    doc,
    evalResult: doc.evaluate(params)
  }));

  const recommendedItems = evaluated.filter(
    (item) => item.evalResult.status === 'required' || item.evalResult.status === 'conditional'
  );

  document.querySelectorAll('.form-filter-btn').forEach((btn) => {
    const mode = btn.dataset.formFilter;
    btn.classList.toggle('active', mode === state.formFilter);
    if (mode === 'recommended') {
      btn.textContent = '本次建議檢附 (' + recommendedItems.length + ')';
    } else if (mode === 'all') {
      btn.textContent = '全部官方文件 (' + OFFICIAL_DOCUMENTS.length + ')';
    }
  });

  if (els.formsSubtitle && state.plan) {
    els.formsSubtitle.textContent =
      '依本次「' + params.venueScope + '・' + params.eventType + '」條件比對課指組 9 份正式 PDF，建議檢附 ' +
      recommendedItems.length + ' 份（可切換查看全部文件，所有檔案均支援線上預覽與直接下載）';
  }

  const visibleItems = state.formFilter === 'recommended' ? recommendedItems : evaluated;
  els.officialFormsList.innerHTML = '';

  visibleItems.forEach(({ doc, evalResult }) => {
    const card = document.createElement('article');
    const cardTone = evalResult.status === 'required'
      ? ' is-required'
      : evalResult.status === 'conditional'
        ? ' is-conditional'
        : '';
    card.className = 'form-template-card' + cardTone;

    const row = document.createElement('div');
    row.className = 'form-template-row';

    const info = document.createElement('div');
    info.className = 'form-template-info';

    const titleLine = document.createElement('div');
    titleLine.className = 'form-template-title-line';

    const titleEl = document.createElement('h3');
    titleEl.className = 'form-template-title';
    titleEl.textContent = doc.title;

    const badgeEl = document.createElement('span');
    badgeEl.className = 'form-status-badge is-' + evalResult.status;
    badgeEl.textContent = evalResult.badgeText;

    const catTag = document.createElement('span');
    catTag.className = 'source-badge badge-suggestion';
    catTag.textContent = doc.categoryTag;

    titleLine.appendChild(titleEl);
    titleLine.appendChild(badgeEl);
    titleLine.appendChild(catTag);

    const metaEl = document.createElement('div');
    metaEl.className = 'form-template-meta';
    metaEl.textContent = '送件時限：' + doc.deadlineSummary;

    const reasonEl = document.createElement('p');
    reasonEl.className = 'form-template-reason';
    reasonEl.textContent = '判定依據：' + evalResult.reason;

    const descEl = document.createElement('p');
    descEl.className = 'form-template-desc';
    descEl.textContent = doc.notes;

    info.appendChild(titleLine);
    info.appendChild(metaEl);
    info.appendChild(reasonEl);
    info.appendChild(descEl);

    const actions = document.createElement('div');
    actions.className = 'form-template-actions';

    const previewLink = document.createElement('a');
    previewLink.className = 'btn btn-secondary btn-sm';
    previewLink.href = doc.url;
    previewLink.target = '_blank';
    previewLink.rel = 'noopener noreferrer';
    previewLink.textContent = '預覽 PDF';

    const downloadLink = document.createElement('a');
    const isPrimaryAction = evalResult.status === 'required' || evalResult.status === 'conditional';
    downloadLink.className = 'btn btn-sm ' + (isPrimaryAction ? 'btn-primary' : 'btn-secondary');
    downloadLink.href = doc.url;
    downloadLink.download = doc.downloadName;
    downloadLink.textContent = '下載 PDF';

    actions.appendChild(previewLink);
    actions.appendChild(downloadLink);

    row.appendChild(info);
    row.appendChild(actions);
    card.appendChild(row);
    els.officialFormsList.appendChild(card);
  });
}

function renderCustomForms() {
  els.customFormList.innerHTML = '';
  state.customForms.forEach((item, idx) => {
    const row = document.createElement('div');
    row.className = 'custom-form-row';

    const info = document.createElement('div');
    info.className = 'custom-form-info';

    const nameEl = document.createElement('div');
    nameEl.className = 'custom-form-name';
    nameEl.textContent = item.name;
    info.appendChild(nameEl);

    if (isSafeHttpUrl(item.location)) {
      const linkEl = document.createElement('a');
      linkEl.className = 'custom-form-link';
      linkEl.href = item.location;
      linkEl.target = '_blank';
      linkEl.rel = 'noopener noreferrer';
      linkEl.textContent = item.location;
      info.appendChild(linkEl);
    } else {
      const textEl = document.createElement('div');
      textEl.className = 'task-meta';
      textEl.textContent = item.location;
      info.appendChild(textEl);
    }

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'row-icon-btn is-danger';
    delBtn.textContent = '移除';
    delBtn.addEventListener('click', () => {
      state.customForms.splice(idx, 1);
      renderCustomForms();
    });

    row.appendChild(info);
    row.appendChild(delBtn);
    els.customFormList.appendChild(row);
  });
}

function resetAll() {
  state.plan = null;
  state.messages = [];
  state.expandedTools = {};
  state.activeFilter = 'all';
  state.assigneeFilter = 'all';
  state.formFilter = 'recommended';
  state.editingTaskId = null;
  state.isBudgetEditing = false;
  state.isSubmitting = false;
  state.currentSpec = createEmptySpec();
  state.partialParams = {
    date: null,
    venueScope: null,
    headcount: null,
    budget: null,
    eventType: '一般社團活動',
    isOvernight: false,
    durationDays: 1,
    rawPrompt: '',
    rawDateHint: ''
  };

  els.promptInput.value = '';
  els.sendBtn.disabled = false;
  els.turnCounter.textContent = '0 則紀錄';
  els.chatLog.innerHTML = '<div class="chat-empty">尚未輸入活動需求，可從上方選擇範例或於下方輸入文字。</div>';
  els.addTaskForm.classList.add('hidden');
  els.customFormAdder.classList.add('hidden');
  if (els.fortuneCard) {
    els.fortuneCard.classList.add('hidden');
  }
  hideMissingPanel();
  els.resultsView.classList.add('hidden');
  els.workingView.classList.add('hidden');
  els.welcomeView.classList.remove('hidden');
  els.exportBtn.disabled = true;
  updateStepper(0, 0);
  setActivePage('overview');
  const now = new Date();
  state.calendarYear = now.getFullYear();
  state.calendarMonth = now.getMonth();
  state.calendarSelectedDate = formatDateIso(now);
  state.calendarAssigneeFilter = 'all';
  renderTeamRoster();
  renderCalendar();
  renderOfficialDocuments();
  renderCustomForms();
  updateSoundToggleUi();
  setSpriteState(
    'welcome',
    '嗨！今天想籌備什麼社團活動呢？',
    '輸入活動想法，例如日期、校內或校外、人數與預算，我會立刻幫你對照課指組規章並排出完整籌備進度。'
  );
  updateWorkspaceChrome();
}

function bindEvents() {
  if (els.spriteStage) {
    els.spriteStage.addEventListener('click', handleSpritePoke);
  }

  if (els.drawFortuneBtn) {
    els.drawFortuneBtn.addEventListener('click', drawFortuneCard);
  }

  if (els.soundToggleBtn) {
    els.soundToggleBtn.addEventListener('click', () => {
      state.soundEnabled = !state.soundEnabled;
      saveSoundPreference();
      updateSoundToggleUi();
      if (state.soundEnabled) {
        playSpriteChime('poke');
      }
    });
  }

  document.querySelectorAll('.example-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (state.isSubmitting) return;
      state.currentSpec = createEmptySpec();
      state.spriteState = 'welcome';
      const text = btn.dataset.example || '';
      els.promptInput.value = '';
      handleUserSubmission(text);
    });
  });

  els.promptForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = els.promptInput.value.trim();
    if (!text) return;
    els.promptInput.value = '';
    handleUserSubmission(text);
  });

  els.promptInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      els.promptForm.requestSubmit();
    }
  });

  els.missingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (state.isSubmitting) return;
    const mergedSpec = {
      event_type: els.fieldEventType.value || state.currentSpec.event_type || null,
      target_date: els.fieldDate.value || null,
      venue_type: els.fieldVenue.value || null,
      headcount: els.fieldHeadcount.value !== '' ? Number(els.fieldHeadcount.value) : null,
      budget: els.fieldBudget.value !== '' ? Number(els.fieldBudget.value) : null,
      has_overnight_or_bus: state.currentSpec.has_overnight_or_bus ?? null,
      notes: state.currentSpec.notes || ''
    };
    const missing = findMissingSpecFields(mergedSpec);
    if (missing.length > 0) {
      showMissingPanel(mergedSpec, missing);
      return;
    }
    const summaryInput =
      '補齊條件：' +
      mergedSpec.target_date + ' ' +
      mergedSpec.venue_type + ' ' +
      mergedSpec.event_type + ' ' +
      mergedSpec.headcount + ' 人，預算 ' + formatCurrency(mergedSpec.budget);
    mergedSpec.notes = mergedSpec.notes ? mergedSpec.notes + '\n' + summaryInput : summaryInput;
    state.currentSpec = mergedSpec;
    appendChatMessage('user', summaryInput);
    executeAgentPipeline(summaryInput, mergedSpec);
  });

  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeFilter = btn.dataset.filter || 'all';
      renderTasks();
    });
  });

  document.querySelectorAll('.form-filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.formFilter = btn.dataset.formFilter || 'recommended';
      renderOfficialDocuments();
    });
  });

  document.querySelectorAll('.nav-page-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      setActivePage(btn.dataset.pageTarget || 'overview');
    });
  });

  document.querySelectorAll('[data-jump-page]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetPage = btn.dataset.jumpPage || 'overview';
      setActivePage(targetPage);
      if (targetPage === 'overview' && !state.plan && els.promptInput) {
        els.promptInput.focus();
      }
    });
  });

  if (els.addMemberForm) {
    els.addMemberForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = els.newMemberInput.value.trim();
      if (!name) return;
      if (!state.teamMembers.includes(name)) {
        state.teamMembers.push(name);
        saveTeamMembers();
      }
      els.newMemberInput.value = '';
      state.assigneeFilter = name;
      renderTeamRoster();
      renderCalendar();
      if (state.plan) {
        renderTasks();
      }
    });
  }

  if (els.calendarPrevMonthBtn) {
    els.calendarPrevMonthBtn.addEventListener('click', () => {
      state.calendarMonth -= 1;
      if (state.calendarMonth < 0) {
        state.calendarMonth = 11;
        state.calendarYear -= 1;
      }
      renderCalendar();
      updateWorkspaceChrome();
    });
  }

  if (els.calendarNextMonthBtn) {
    els.calendarNextMonthBtn.addEventListener('click', () => {
      state.calendarMonth += 1;
      if (state.calendarMonth > 11) {
        state.calendarMonth = 0;
        state.calendarYear += 1;
      }
      renderCalendar();
      updateWorkspaceChrome();
    });
  }

  if (els.calendarTodayBtn) {
    els.calendarTodayBtn.addEventListener('click', () => {
      const now = new Date();
      state.calendarYear = now.getFullYear();
      state.calendarMonth = now.getMonth();
      state.calendarSelectedDate = formatDateIso(now);
      renderCalendar();
      updateWorkspaceChrome();
    });
  }

  if (els.calendarJumpEventBtn) {
    els.calendarJumpEventBtn.addEventListener('click', () => {
      if (!state.plan || !state.plan.params || !state.plan.params.date) return;
      const evDate = parseIsoDate(state.plan.params.date);
      state.calendarYear = evDate.getFullYear();
      state.calendarMonth = evDate.getMonth();
      state.calendarSelectedDate = state.plan.params.date;
      renderCalendar();
      updateWorkspaceChrome();
    });
  }

  if (els.calendarAssigneeFilter) {
    els.calendarAssigneeFilter.addEventListener('change', () => {
      state.calendarAssigneeFilter = els.calendarAssigneeFilter.value || 'all';
      renderCalendar();
    });
  }

  if (els.calendarQuickAddForm) {
    els.calendarQuickAddForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!state.plan) return;
      const title = els.calendarQuickTaskTitle.value.trim();
      const deadline = state.calendarSelectedDate;
      if (!title || !deadline) return;
      const timing = computeTaskTiming(deadline);
      state.plan.tasks.push({
        id: 'custom-' + state.customTaskSeq++,
        title,
        deadline,
        offsetLabel: timing.offsetLabel,
        isOverdue: timing.isOverdue,
        sourceType: 'custom',
        dependency: '無前置依賴',
        note: '由籌備日曆快速新增',
        assignee: els.calendarQuickTaskAssignee ? (els.calendarQuickTaskAssignee.value || '') : '',
        completed: false
      });
      state.plan.tasks.sort((a, b) => a.deadline.localeCompare(b.deadline));
      els.calendarQuickTaskTitle.value = '';
      renderTeamRoster();
      renderTasks();
      playSpriteChime('poke');
    });
  }

  if (els.autoAssignTasksBtn) {
    els.autoAssignTasksBtn.addEventListener('click', () => {
      if (!state.plan || state.teamMembers.length === 0) return;
      state.plan.tasks.forEach((task) => {
        if (!task.assignee) {
          task.assignee = suggestAssigneeForTask(task);
        }
      });
      renderTeamRoster();
      renderTasks();
    });
  }

  if (els.resetTeamRosterBtn) {
    els.resetTeamRosterBtn.addEventListener('click', () => {
      state.teamMembers = DEFAULT_TEAM_MEMBERS.slice();
      saveTeamMembers();
      if (state.plan) {
        state.plan.tasks.forEach((t) => {
          if (t.assignee && !state.teamMembers.includes(t.assignee)) {
            t.assignee = '';
          }
        });
      }
      state.assigneeFilter = 'all';
      renderTeamRoster();
      if (state.plan) {
        renderTasks();
      }
    });
  }

  els.toggleAddTaskBtn.addEventListener('click', () => {
    if (!state.plan) return;
    const isHidden = els.addTaskForm.classList.contains('hidden');
    els.addTaskForm.classList.toggle('hidden', !isHidden);
    if (isHidden) {
      if (!els.newTaskDate.value) {
        els.newTaskDate.value = state.plan.params.date;
      }
      populateAssigneeSelect(els.newTaskAssignee, '');
      els.newTaskTitle.focus();
    }
  });

  els.cancelAddTaskBtn.addEventListener('click', () => {
    els.addTaskForm.reset();
    els.addTaskForm.classList.add('hidden');
  });

  els.addTaskForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!state.plan) return;
    const title = els.newTaskTitle.value.trim();
    const deadline = els.newTaskDate.value;
    if (!title || !deadline) return;
    const timing = computeTaskTiming(deadline);
    state.plan.tasks.push({
      id: 'custom-' + state.customTaskSeq++,
      title,
      deadline,
      offsetLabel: timing.offsetLabel,
      isOverdue: timing.isOverdue,
      sourceType: els.newTaskSource.value || 'custom',
      dependency: els.newTaskDep.value.trim() || '無前置依賴',
      note: els.newTaskNote.value.trim() || '幹部自訂執行項目',
      assignee: els.newTaskAssignee.value || '',
      completed: false
    });
    state.plan.tasks.sort((a, b) => a.deadline.localeCompare(b.deadline));
    els.addTaskForm.reset();
    els.newTaskDate.value = state.plan.params.date;
    els.addTaskForm.classList.add('hidden');
    renderTeamRoster();
    renderTasks();
  });

  els.toggleBudgetEditBtn.addEventListener('click', () => {
    if (!state.plan) return;
    state.isBudgetEditing = !state.isBudgetEditing;
    renderBudget(state.plan.budgetAllocation);
  });

  els.addBudgetRowBtn.addEventListener('click', () => {
    if (!state.plan) return;
    state.plan.budgetAllocation.items.push({
      category: '自訂科目',
      percentage: 0,
      amount: 0,
      note: '幹部自行增列項目'
    });
    renderBudget(state.plan.budgetAllocation);
    const inputs = els.budgetTableBody.querySelectorAll('.budget-cat-input');
    if (inputs.length > 0) {
      inputs[inputs.length - 1].focus();
      inputs[inputs.length - 1].select();
    }
  });

  els.syncTotalBudgetBtn.addEventListener('click', () => {
    if (!state.plan) return;
    const items = state.plan.budgetAllocation.items;
    const newTotal = items.reduce((acc, item) => acc + Math.max(0, Number(item.amount) || 0), 0);
    state.plan.params.budget = newTotal;
    state.plan.params.perPerson = Math.round(newTotal / Math.max(1, state.plan.params.headcount || 1));
    els.metricBudget.textContent = formatCurrency(newTotal);
    recalculatePercentagesFromAmounts();
    renderBudget(state.plan.budgetAllocation);
    renderOfficialDocuments();
  });

  els.rescaleBudgetBtn.addEventListener('click', () => {
    if (!state.plan) return;
    const items = state.plan.budgetAllocation.items;
    const targetTotal = Math.max(0, Number(state.plan.params.budget) || 0);
    const pctSum = items.reduce((acc, item) => acc + Math.max(0, Number(item.percentage) || 0), 0);
    if (pctSum <= 0) return;

    let sumAllocated = 0;
    let pctAssigned = 0;
    items.forEach((item, idx) => {
      if (idx === items.length - 1) {
        item.percentage = Math.max(0, 100 - pctAssigned);
        item.amount = Math.max(0, targetTotal - sumAllocated);
      } else {
        const normPct = Math.round(((Number(item.percentage) || 0) / pctSum) * 100);
        const amt = Math.round((targetTotal * normPct) / 100);
        item.percentage = normPct;
        item.amount = amt;
        pctAssigned += normPct;
        sumAllocated += amt;
      }
    });
    renderBudget(state.plan.budgetAllocation);
  });

  els.resetBudgetBtn.addEventListener('click', () => {
    if (!state.plan || !state.plan.budgetAllocation.defaultItems) return;
    const targetTotal = Math.max(0, Number(state.plan.params.budget) || 0);
    const defaults = state.plan.budgetAllocation.defaultItems;
    let sumAllocated = 0;
    state.plan.budgetAllocation.items = defaults.map((item, idx) => {
      let amount = Math.round((targetTotal * item.percentage) / 100);
      if (idx === defaults.length - 1) {
        amount = Math.max(0, targetTotal - sumAllocated);
      } else {
        sumAllocated += amount;
      }
      return {
        category: item.category,
        percentage: item.percentage,
        amount,
        note: item.note
      };
    });
    renderBudget(state.plan.budgetAllocation);
  });

  document.querySelectorAll('.step-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.target;
      if (!targetId || els.resultsView.classList.contains('hidden')) return;
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  els.toggleCustomFormBtn.addEventListener('click', () => {
    const isHidden = els.customFormAdder.classList.contains('hidden');
    els.customFormAdder.classList.toggle('hidden', !isHidden);
    if (isHidden) {
      els.customFormName.focus();
    }
  });

  els.cancelCustomFormBtn.addEventListener('click', () => {
    els.customFormAdder.reset();
    els.customFormAdder.classList.add('hidden');
  });

  els.customFormAdder.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = els.customFormName.value.trim();
    const location = els.customFormUrl.value.trim();
    if (!name || !location) return;
    state.customForms.push({ name, location });
    els.customFormAdder.reset();
    els.customFormAdder.classList.add('hidden');
    renderCustomForms();
  });

  els.resetBtn.addEventListener('click', resetAll);

  els.exportBtn.addEventListener('click', () => {
    if (!state.plan) return;
    const docHtml = buildDocumentExport(state.plan);
    const blob = new Blob(['\uFEFF', docHtml], { type: 'application/msword;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = state.plan.eventTitle + '_' + state.plan.params.date + '.doc';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  });
}

bindEvents();
resetAll();
