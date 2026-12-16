from __future__ import annotations

from datetime import date, timedelta
from typing import Literal


DayType = Literal["working_days", "calendar_days"]


class DateCalculatorTool:
    def __init__(self, holidays: set[date] | None = None) -> None:
        self.holidays: set[date] = holidays or set()

    def is_working_day(self, d: date) -> bool:
        if d.weekday() >= 5:  # 5=週六, 6=週日
            return False
        if d in self.holidays:
            return False
        return True

    def subtract_days(
        self,
        target_date: date,
        days: int,
        day_type: DayType = "calendar_days",
    ) -> date:
        if days <= 0:
            return target_date

        if day_type == "calendar_days":
            return target_date - timedelta(days=days)

        current = target_date
        remaining = days
        while remaining > 0:
            current -= timedelta(days=1)
            if self.is_working_day(current):
                remaining -= 1
        return current

    def add_calendar_days(self, base_date: date, days: int) -> date:
        return base_date + timedelta(days=days)

    def check_lead_time_feasibility(
        self,
        due_date: date,
        reference_today: date | None = None,
    ) -> dict[str, int | bool]:
        today = reference_today or date.today()
        delta_days = (due_date - today).days
        return {
            "is_feasible": delta_days >= 0,
            "days_until_due": delta_days,
        }