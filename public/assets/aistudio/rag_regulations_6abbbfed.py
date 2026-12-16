from __future__ import annotations

import json
from pathlib import Path
from typing import Any


class RegulationRAGTool:
    def __init__(self, jsonl_paths: list[str | Path]) -> None:
        self.records: list[dict[str, Any]] = []
        for p in jsonl_paths:
            path = Path(p)
            if not path.exists():
                continue
            with path.open("r", encoding="utf-8") as f:
                for line in f:
                    line = line.strip()
                    if line:
                        self.records.append(json.loads(line))

    def search(
        self,
        query: str,
        category: str | None = None,
        applies_to: str | None = None,
        top_k: int = 5,
    ) -> list[dict[str, Any]]:
        query_lower = query.lower().strip()
        keywords = [w for w in query_lower.replace("、", " ").replace("，", " ").split() if w]

        scored: list[tuple[int, dict[str, Any]]] = []
        for rec in self.records:
            if category and rec.get("category") != category:
                continue

            score = 0
            rec_applies = [str(x).lower() for x in rec.get("applies_to", [])]
            if applies_to and applies_to.lower() in rec_applies:
                score += 4

            haystack = " ".join([
                str(rec.get("title", "")),
                str(rec.get("summary", "")),
                str(rec.get("content", "")),
                str(rec.get("law_name", "")),
                str(rec.get("category", "")),
                " ".join(rec_applies),
            ]).lower()

            if query_lower and query_lower in haystack:
                score += 6

            for kw in keywords:
                if kw in haystack:
                    score += 2

            if score > 0:
                scored.append((score, rec))

        scored.sort(key=lambda x: x[0], reverse=True)
        return [rec for _, rec in scored[:top_k]]