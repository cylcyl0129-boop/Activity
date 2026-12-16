from __future__ import annotations

from dataclasses import dataclass, field
from typing import Any, Literal


DayType = Literal["working_days", "calendar_days"]


@dataclass
class EventSpec:
    event_type: str | None = None
    target_date: str | None = None  # YYYY-MM-DD
    headcount: int | None = None
    budget: int | None = None
    venue_type: Literal["校內", "校外", "校際", "線上", "未定"] | str | None = None
    has_overnight_or_bus: bool | None = None
    notes: str = ""

    def find_missing_fields(self) -> list[str]:
        missing: list[str] = []
        if not self.event_type:
            missing.append("event_type")
        if not self.target_date:
            missing.append("target_date")
        if self.headcount is None or self.headcount <= 0:
            missing.append("headcount")
        if self.budget is None or self.budget < 0:
            missing.append("budget")
        if not self.venue_type:
            missing.append("venue_type")
        return missing


@dataclass
class ToolCallLog:
    tool_name: str
    arguments: dict[str, Any]
    summary: str
    sources: list[str] = field(default_factory=list)
    raw_output: Any = None


@dataclass
class TaskNode:
    task_id: str
    title: str
    category: str
    due_date: str | None
    lead_time_days: int
    day_type: DayType = "calendar_days"
    depends_on: list[str] = field(default_factory=list)
    source_type: Literal["規章明文規定", "系統推估建議"] = "系統推估建議"
    reference: str = ""
    description: str = ""


@dataclass
class RiskAlert:
    level: Literal["info", "warning", "critical"]
    title: str
    detail: str
    source_type: Literal["規章明文規定", "系統推估建議"] = "系統推估建議"
    reference: str = ""


@dataclass
class BudgetLineItem:
    item_name: str
    category: str
    ratio: float
    estimated_amount: int
    note: str = ""


@dataclass
class AgentPlanResult:
    status: Literal["need_clarification", "ready"]
    clarification_question: str = ""
    missing_fields: list[str] = field(default_factory=list)
    spec: EventSpec = field(default_factory=EventSpec)
    thought_steps: list[str] = field(default_factory=list)
    tool_logs: list[ToolCallLog] = field(default_factory=list)
    tasks: list[TaskNode] = field(default_factory=list)
    budget_items: list[BudgetLineItem] = field(default_factory=list)
    risk_alerts: list[RiskAlert] = field(default_factory=list)