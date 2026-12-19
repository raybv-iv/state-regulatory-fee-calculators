import pathlib
from overlap_build_gate import audit_cross_page_overlap


def test_blocks_doorway_clones_and_verifies_real_public_pages():
    clones = {
        "ca": "Calculate your state contractor license surety bond and annual franchise renewal fee instantly using our table.",
        "tx": "Calculate your state contractor license surety bond and annual franchise renewal fee instantly using our chart.",
    }
    assert audit_cross_page_overlap(clones)["build_approved"] is False

    pub = pathlib.Path(__file__).resolve().parents[1] / "public"
    real_pages = {p.name: p.read_text(encoding="utf-8") for p in pub.glob("*.html")}
    assert len(real_pages) == 4
    res = audit_cross_page_overlap(real_pages)
    assert res["build_approved"] is True, f"Overlap violation: {res}"
    assert res["max_overlap"] < 0.48
    assert "S.C. Code Ann. § 30-2-50" in real_pages["south-carolina-act388-recording.html"]
