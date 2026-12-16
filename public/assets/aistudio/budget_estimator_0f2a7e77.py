from __future__ import annotations

from agent.schemas import BudgetLineItem


TYPE_PROFILES: dict[str, list[tuple[str, str, float, str]]] = {
    "迎新": [
        ("場地與器材佈置", "場地器材", 0.20, "系統推估建議：含場地借用支援、道具與音控需求"),
        ("迎新餐飲與茶點", "餐飲茶點", 0.30, "系統推估建議：依人數估算點心/飲水（注意校外/補助規範）"),
        ("活動文宣與名牌道具", "文宣材料", 0.25, "系統推估建議：海報、手冊、闖關道具與材料"),
        ("交通與保險/雜支", "交通保險", 0.15, "系統推估建議：校外活動需留意平安險與家長同意書"),
        ("預備金", "預備金", 0.10, "系統推估建議：因應臨時增額或突發狀況"),
    ],
    "茶會": [
        ("茶點與飲品", "餐飲茶點", 0.45, "系統推估建議：茶會核心項目，留意食品安全與包裝"),
        ("場地佈置與文宣", "文宣材料", 0.25, "系統推估建議：海報、桌牌與現場佈置"),
        ("活動道具與用品", "場地器材", 0.15, "系統推估建議：杯盤、清潔與活動小物"),
        ("預備金", "預備金", 0.15, "系統推估建議：應付臨時出席人數變動"),
    ],
    "社博擺攤": [
        ("攤位視覺與文宣海報", "文宣材料", 0.40, "系統推估建議：海報、傳單、展示立牌（需注意核章與張貼規定）"),
        ("招募小物與體驗材料", "場地器材", 0.35, "系統推估建議：吸引新生體驗或追蹤的器材/小物"),
        ("幹部飲水與輪班點心", "餐飲茶點", 0.10, "系統推估建議：擺攤時段幹部補充能量"),
        ("預備金", "預備金", 0.15, "系統推估建議：補印文宣或應急耗材"),
    ],
    "講座": [
        ("講者致謝與交通/接待", "交通保險", 0.35, "系統推估建議：若涉校外人士或出差報支需依學校規定"),
        ("場地支援與設備", "場地器材", 0.20, "系統推估建議：視場地需求確認麥克風、投影與音控"),
        ("文宣海報與講義印刷", "文宣材料", 0.25, "系統推估建議：宣傳海報、報名/簽到與講義印製"),
        ("茶水/點心", "餐飲茶點", 0.10, "系統推估建議：講者與工作人員飲水點心"),
        ("預備金", "預備金", 0.10, "系統推估建議：臨時行政或器材調整"),
    ],
}

DEFAULT_PROFILE: list[tuple[str, str, float, str]] = [
    ("場地與器材", "場地器材", 0.25, "系統推估建議：場地支援、器材與現場設備"),
    ("餐飲與茶點", "餐飲茶點", 0.25, "系統推估建議：依活動時長與人數配置"),
    ("文宣與活動材料", "文宣材料", 0.25, "系統推估建議：海報、印刷與活動耗材"),
    ("交通/保險/行政雜支", "交通保險", 0.15, "系統推估建議：視活動性質確認保險與核銷單據"),
    ("預備金", "預備金", 0.10, "系統推估建議：建議保留 10% 彈性預備金"),
]


class BudgetEstimatorTool:
    def estimate(
        self,
        event_type: str | None,
        total_budget: int,
        headcount: int | None = None,
    ) -> list[BudgetLineItem]:
        budget = max(0, int(total_budget))
        profile = TYPE_PROFILES.get(event_type or "", DEFAULT_PROFILE)

        items: list[BudgetLineItem] = []
        allocated = 0
        for idx, (name, cat, ratio, base_note) in enumerate(profile):
            if idx < len(profile) - 1:
                amount = int(round(budget * ratio))
                allocated += amount
            else:
                amount = max(0, budget - allocated)

            per_head_hint = ""
            if headcount and headcount > 0 and cat == "餐飲茶點" and amount > 0:
                per_head_hint = f"（約每人 {amount / headcount:.1f} 元）"

            items.append(
                BudgetLineItem(
                    item_name=name,
                    category=cat,
                    ratio=ratio,
                    estimated_amount=amount,
                    note=f"{base_note}{per_head_hint}",
                )
            )
        return items