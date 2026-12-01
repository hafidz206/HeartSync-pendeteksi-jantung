import os
os.environ.pop("ANTHROPIC_API_KEY", None)  # paksa mode fallback
from app import app


def test_emergency_skips_llm():
    r = app.test_client().post("/api/chat", json={"message": "nyeri dada hebat"})
    j = r.get_json()
    assert r.status_code == 200 and j["level"] == "emergency" and j["source"] == "safety"


def test_fallback_answer():
    j = app.test_client().post("/api/chat", json={"message": "bagaimana pola makan sehat?"}).get_json()
    assert j["source"] == "fallback" and "garam" in j["reply"].lower()


def test_validation():
    c = app.test_client()
    assert c.post("/api/chat", json={"message": ""}).status_code == 400
    assert c.post("/api/chat", json={"message": "a" * 501}).status_code == 400
