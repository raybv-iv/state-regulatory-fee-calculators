"""Programmatic SEO <0.48 4-gram Jaccard Shingle Overlap Build Gate."""

from typing import Dict, Set
import re


def strip_html(raw_html: str) -> str:
    no_scripts = re.sub(r"<(script|style)[^>]*>.*?</\1>", " ", raw_html, flags=re.S | re.I)
    text = re.sub(r"<[^>]+>", " ", no_scripts)
    return " ".join(text.split())


def word_shingles(text: str, k: int = 4) -> Set[str]:
    words = [w.lower() for w in re.findall(r"[a-z0-9]+", text)]
    if len(words) < k:
        return {" ".join(words)} if words else set()
    return {" ".join(words[i : i + k]) for i in range(len(words) - k + 1)}


def audit_cross_page_overlap(pages: Dict[str, str], max_allowed_jaccard: float = 0.48) -> Dict:
    slugs = sorted(pages.keys())
    shingle_map = {s: word_shingles(strip_html(pages[s])) for s in slugs}
    max_seen = 0.0
    violations = []
    for i in range(len(slugs)):
        for j in range(i + 1, len(slugs)):
            a, b = shingle_map[slugs[i]], shingle_map[slugs[j]]
            union = len(a | b)
            sim = (len(a & b) / union) if union else 0.0
            max_seen = max(max_seen, sim)
            if sim > max_allowed_jaccard:
                violations.append({"page_a": slugs[i], "page_b": slugs[j], "overlap": round(sim, 4)})
    return {"build_approved": len(violations) == 0, "max_overlap": round(max_seen, 4), "violations": violations}
