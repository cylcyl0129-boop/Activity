from __future__ import annotations

import json
import os
from datetime import date, datetime
from pathlib import Path
from typing import Any
from urllib import error, request

from agent.prompts import SYSTEM_PROMPT, build_clarification_message
from agent.schemas import (
    AgentPlanResult,
    BudgetLineItem,
    EventSpec,
    RiskAlert,
    TaskNode,
    ToolCallLog,
)
from tools.budget_estimator import BudgetEstimatorTool
from tools.date_calculator import DateCalculatorTool
from tools.rag_regulations import RegulationRAGTool


class EventManagerPlanner:
    def __init__(
        self,
        rag_tool: RegulationRAGTool,
        date_tool: DateCalculatorTool | None = None,
        budget_tool: BudgetEstimatorTool | None = None,
        groq_api_key: str | None = None,
        model: str = "llama-3.3-70b-versatile",
    ) -> None:
        self.rag_tool = rag_tool
        self.date_tool = date_tool or DateCalculatorTool()
        self.budget_tool = budget_tool or BudgetEstimatorTool()
        self.groq_api_key = groq_api_key or os.getenv("GROQ_API_KEY", "")
        self.model = model

    def extract_spec(self, user_input: str, current_spec: EventSpec | None = None) -> EventSpec:
        base = EventSpec(
            event_type=current_spec.event_type if current_spec else None,
            target_date=current_spec.target_date if current_spec else None,
            headcount=current_spec.headcount if current_spec else None,
            budget=current_spec.budget if current_spec else None,
            venue_type=current_spec.venue_type if current_spec else None,
            has_overnight_or_bus=current_spec.has_overnight_or_bus if current_spec else None,
            notes=current_spec.notes if current_spec else "",
        )
        text = user_input.strip()
        if not text:
            return base

        if self.groq_api_key:
            extracted = self._extract_with_groq(text)
            if extracted:
                if extracted.get("event_type"):
                    base.event_type = str(extracted["event_type"])
                if extracted.get("target_date"):
                    base.target_date = str(extracted["target_date"])
                if isinstance(extracted.get("headcount"), int) and extracted["headcount"] > 0:
                    base.headcount = extracted["headcount"]
                if isinstance(extracted.get("budget"), int) and extracted["budget"] >= 0:
                    base.budget = extracted["budget"]
                if extracted.get("venue_type"):
                    base.venue_type = str(extracted["venue_type"])
                if isinstance(extracted.get("has_overnight_or_bus"), bool):
                    base.has_overnight_or_bus = extracted["has_overnight_or_bus"]

        return self._fallback_rule_extract(text, base)

    def _extract_with_groq(self, text: str) -> dict[str, Any] | None:
        prompt = (
            "請從以下使用者輸入擷取活動需求，僅回傳合法 JSON 物件，不要加其他文字：\n"
            '{"event_type": str|null, "target_date": "YYYY-MM-DD"|null, '
            '"headcount": int|null, "budget": int|null, '
            '"venue_type": "校內"|"校外"|"校際"|"線上"|null, '
            '"has_overnight_or_bus": bool|null}\n'
            f"今天日期為：{date.today().isoformat()}\n"
            f"使用者輸入：{text}"
        )
        payload = {
            "model": self.model,
            "temperature": 0,
            "response_format": {"type": "json_object"},
            "messages": [
                {"role": "system", "content": SYSTEM_PROMPT},
                {"role": "user", "content": prompt},
            ],
        }
        req = request.Request(
            "https://api.groq.com/openai/v1/chat/completions",
            data=json.dumps(payload).encode("utf-8"),
            headers={
                "Content-Type": "application/json",
                "Authorization": f"Bearer {self.groq_api_key}",
            },
            method="POST",
        )
        try:
            with request.urlopen(req, timeout=20) as resp:
                data = json.loads(resp.read().decode("utf-8"))
                content = data["choices"][0]["message"]["content"]
                return json.loads(content)
        except (error.URLError, TimeoutError, KeyError, json.JSONDecodeError):
            return None

    def _fallback_rule_extract(self, text: str, spec: EventSpec) -> EventSpec:
        if not spec.event_type:
            for kw in ["迎新", "茶會", "社博", "擺攤", "講座", "成發", "成果發表", "旅遊", "競賽", "研習"]:
                if kw in text:
                    spec.event_type = "社博擺攤" if kw in ["社博", "擺攤"] else ("成發" if kw == "成果發表" else kw)
                    break

        if not spec.venue_type:
            if "校外" in text or "旅遊" in text or "租車" in text or "遊覽車" in text:
                spec.venue_type = "校外"
            elif "校際" in text:
                spec.venue_type = "校際"
            elif "校內" in text or "活動中心" in text or "音樂廳" in text:
                spec.venue_type = "校內"

        if spec.has_overnight_or_bus is None:
            if any(k in text for k in ["遊覽車", "租車", "過夜", "住宿", "露營"]):
                spec.has_overnight_or_bus = True

        return spec

    def run(
        self,
        user_input: str,
        current_spec: EventSpec | None = None,
        reference_today: date | None = None,
    ) -> AgentPlanResult:
        today = reference_today or date.today()
        spec = self.extract_spec(user_input, current_spec=current_spec)
        missing = spec.find_missing_fields()

        thought_steps: list[str] = [
            f"步驟 1（需求解析）：擷取活動類型={spec.event_type or '未提供'}、目標日期={spec.target_date or '未提供'}、人數={spec.headcount or '未提供'}、預算={spec.budget if spec.budget is not None else '未提供'}、場地類型={spec.venue_type or '未提供'}。",
        ]

        if missing:
            thought_steps.append(f"步驟 2（完整性檢核）：偵測到缺漏欄位 {missing}，暫停排程並產生追問。")
            return AgentPlanResult(
                status="need_clarification",
                clarification_question=build_clarification_message(missing),
                missing_fields=missing,
                spec=spec,
                thought_steps=thought_steps,
            )

        target_dt = datetime.strptime(str(spec.target_date), "%Y-%m-%d").date()
        thought_steps.append("步驟 2（完整性檢核）：必要參數已齊全，進入動態工具呼叫與任務拆解。")

        tool_logs: list[ToolCallLog] = []

        rag_query = f"{spec.event_type} {spec.venue_type} 活動申請 場地借用 經費補助 成果報告 保險"
        rules = self.rag_tool.search(
            query=rag_query,
            applies_to=spec.event_type,
            top_k=6,
        )
        tool_logs.append(
            ToolCallLog(
                tool_name="rag_regulations.search",
                arguments={"query": rag_query, "applies_to": spec.event_type, "top_k": 6},
                summary=f"檢索到 {len(rules)} 筆相關課指組規章與表單規範。",
                sources=[f"{r.get('law_name')}（{r.get('article')}）" for r in rules],
                raw_output=rules,
            )
        )

        budget_items: list[BudgetLineItem] = self.budget_tool.estimate(
            event_type=spec.event_type,
            total_budget=int(spec.budget or 0),
            headcount=spec.headcount,
        )
        tool_logs.append(
            ToolCallLog(
                tool_name="budget_estimator.estimate",
                arguments={"event_type": spec.event_type, "total_budget": spec.budget, "headcount": spec.headcount},
                summary=f"依「{spec.event_type}」與總預算 {spec.budget} 元試算 {len(budget_items)} 項建議分配（系統推估建議）。",
                sources=["budget_estimator.py（系統推估建議）"],
                raw_output=budget_items,
            )
        )

        tasks, date_calc_entries = self._build_tasks_and_dates(spec, target_dt, rules)
        tool_logs.append(
            ToolCallLog(
                tool_name="date_calculator.subtract_days",
                arguments={"target_date": target_dt.isoformat(), "task_count": len(tasks)},
                summary=f"以活動日 {target_dt.isoformat()} 為基準推算 {len(tasks)} 項任務截止日。",
                sources=["date_calculator.py", "課指組相關規章天數欄位"],
                raw_output=date_calc_entries,
            )
        )

        risk_alerts = self._build_risk_alerts(spec, tasks, target_dt, today, rules)
        thought_steps.append(f"步驟 3（排程與風險檢核）：完成 {len(tasks)} 項任務排程與 {len(risk_alerts)} 則風險預警。")

        return AgentPlanResult(
            status="ready",
            missing_fields=[],
            spec=spec,
            thought_steps=thought_steps,
            tool_logs=tool_logs,
            tasks=tasks,
            budget_items=budget_items,
            risk_alerts=risk_alerts,
        )

    def _build_tasks_and_dates(
        self,
        spec: EventSpec,
        target_dt: date,
        rules: list[dict[str, Any]],
    ) -> tuple[list[TaskNode], list[dict[str, Any]]]:
        tasks: list[TaskNode] = []
        calc_logs: list[dict[str, Any]] = []

        def add_task(
            task_id: str,
            title: str,
            category: str,
            lead_days: int,
            day_type: str,
            depends_on: list[str],
            source_type: str,
            reference: str,
            description: str,
            after_event: bool = False,
        ) -> None:
            if after_event:
                due_dt = self.date_tool.add_calendar_days(target_dt, lead_days)
            else:
                due_dt = self.date_tool.subtract_days(target_dt, lead_days, day_type=day_type)  # type: ignore[arg-type]

            tasks.append(
                TaskNode(
                    task_id=task_id,
                    title=title,
                    category=category,
                    due_date=due_dt.isoformat(),
                    lead_time_days=lead_days,
                    day_type=day_type,  # type: ignore[arg-type]
                    depends_on=depends_on,
                    source_type=source_type,  # type: ignore[arg-type]
                    reference=reference,
                    description=description,
                )
            )
            calc_logs.append({"task_id": task_id, "title": title, "due_date": due_dt.isoformat(), "lead_days": lead_days, "day_type": day_type})

        add_task(
            "T1",
            "擬定活動企劃書、經費預算表與徵詢輔導老師同意",
            "活動申請",
            14 if spec.venue_type == "校外" else 12,
            "calendar_days",
            [],
            "系統推估建議",
            "社團舉辦活動申請表注意事項 / 學生社團組織及活動要點",
            "系統推估建議：先完成企劃書與預算表，並取得指導老師同意以利後續送件。",
        )

        if spec.venue_type == "校外":
            add_task(
                "T2",
                "提送校外活動申請表、計畫書、預算表、名冊、家長同意書與保險資料",
                "活動申請",
                14,
                "calendar_days",
                ["T1"],
                "規章明文規定",
                "社團舉辦活動申請表注意事項（校外活動提前2週提出） / 學生校外活動安全輔導要點第五點（出發前一週送件備查）",
                "校外活動申請表及相關文件應於舉辦日前 2 週提出，並於出發前 1 週送交申請表、計畫、名冊、未成年家長同意書及保險證明（每人保額至少 100 萬元）備查。",
            )
            add_task(
                "T3",
                "確認校外活動平安保險、未成年家長同意書與租車安全檢核",
                "校外安全",
                3,
                "calendar_days",
                ["T2"],
                "規章明文規定",
                "社團舉辦活動申請表注意事項 / 車輛安全檢核項目表",
                "校外活動須辦妥平安保險並於出發前 3 日送交家長同意書；若租用車輛，得標廠商原則上於出發前三日填妥並簽章車輛安全檢核項目表。",
            )
        elif spec.venue_type == "校際":
            add_task(
                "T2",
                "提送校際活動申請表、詳細活動計畫書與預算申請書",
                "活動申請",
                30,
                "calendar_days",
                ["T1"],
                "規章明文規定",
                "社團舉辦活動申請表注意事項（校際活動提前1個月提出）",
                "校際活動申請表及相關文件應於舉辦日前 1 個月提出。",
            )
        else:
            add_task(
                "T2",
                "提送校內活動申請表、企劃書、預算表與場地借用申請",
                "場地與申請",
                10,
                "calendar_days",
                ["T1"],
                "規章明文規定",
                "社團舉辦活動申請表注意事項 / 活動中心場地借用申請表借用須知",
                "校內活動及活動中心場地借用最慢應於活動舉辦日前 10 天提出，並備齊活動企劃書等相關資料（需負責老師與系科主任簽章）。",
            )

        add_task(
            "T4",
            "文宣海報送審蓋張貼章並於活動前兩週內張貼",
            "文宣宣傳",
            14,
            "calendar_days",
            ["T1"],
            "規章明文規定",
            "學務處課外活動指導組公佈欄使用暨張貼管理要點第五點",
            "海報須先送管理單位登記並加蓋張貼章；有活動日期之公告或海報張貼期限以活動日起算往前推 2 星期為限，截止日翌日起須拆除。",
        )

        add_task(
            "T5",
            "採購活動物資、確認場佈時間與行前安全/流程演練",
            "物資與執行",
            3,
            "calendar_days",
            ["T2", "T4"],
            "系統推估建議",
            "活動中心場地借用申請表注意事項 / 學生校外活動安全輔導要點",
            "系統推估建議：完成物資盤點與場佈時段確認；若涉校外或乘車活動，落實安全須知、天候檢視與逃生演練。",
        )

        add_task(
            "T6",
            "繳交社團活動成果報告書與合規單據辦理核銷",
            "成果與核銷",
            14,
            "calendar_days",
            ["T5"],
            "規章明文規定",
            "社團舉辦活動申請表注意事項（活動結束後2週內） / 社團活動成果報告書",
            "活動結束後 2 週內應提活動成果表，申請經費補助者需加附合於規定之單據（成果報告照片高度需小於等於 8 公分）。",
            after_event=True,
        )

        return tasks, calc_logs

    def _build_risk_alerts(
        self,
        spec: EventSpec,
        tasks: list[TaskNode],
        target_dt: date,
        today: date,
        rules: list[dict[str, Any]],
    ) -> list[RiskAlert]:
        alerts: list[RiskAlert] = []

        if spec.event_type in {"迎新", "送舊", "社員大會", "社長改選"}:
            alerts.append(
                RiskAlert(
                    level="warning",
                    title="此類活動依規章不予經費補助",
                    detail=f"依《國立臺中科技大學學生社團活動經費補助作業要點》第四點，社團之迎新、送舊、社員大會、社長改選及經常性活動列為不予補助項目，需以自籌經費為主。",
                    source_type="規章明文規定",
                    reference="國立臺中科技大學學生社團活動經費補助作業要點 第四點",
                )
            )

        if spec.venue_type == "校外":
            alerts.append(
                RiskAlert(
                    level="critical",
                    title="校外活動保險、家長同意書與晚間九時回報義務",
                    detail="未辦妥參加同學平安保險（意外傷害醫療險）不准出隊且不予補助；未成年家長同意書須於出發前 3 日送交；活動期間負責同學須於每晚 9 時前向校安中心回報（04-2219-5999）。",
                    source_type="規章明文規定",
                    reference="社團舉辦活動申請表注意事項 / 學生校外活動安全輔導要點",
                )
            )

        for t in tasks:
            if t.due_date and not t.title.startswith("繳交社團活動成果報告書"):
                due_dt = datetime.strptime(t.due_date, "%Y-%m-%d").date()
                feasibility = self.date_tool.check_lead_time_feasibility(due_dt, reference_today=today)
                if not feasibility["is_feasible"]:
                    alerts.append(
                        RiskAlert(
                            level="critical",
                            title=f"前置時間不足：{t.title}",
                            detail=f"依推算最晚截止日為 {t.due_date}，已早於參考基準日 {today.isoformat()}（差 {abs(int(feasibility['days_until_due']))} 天），建議調整活動日或加快行政簽核。",
                            source_type="系統推估建議",
                            reference="date_calculator.py",
                        )
                    )

        if (spec.budget or 0) == 0:
            alerts.append(
                RiskAlert(
                    level="info",
                    title="總預算為 0 元或尚未填寫",
                    detail="系統推估建議：若活動有實際支出需求，建議補填預估總預算，以便更精準分配場地/器材、餐飲、文宣與預備金。",
                    source_type="系統推估建議",
                    reference="budget_estimator.py",
                )
            )

        return alerts