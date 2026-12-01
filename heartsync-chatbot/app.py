"""HeartSync Chatbot - backend Flask.

Alur: validasi -> triage keselamatan -> (LLM | fallback berbasis aturan) -> respons.
Pesan pengguna TIDAK disimpan (privasi data kesehatan).
"""
import logging
import os
import time
from collections import defaultdict, deque

from dotenv import load_dotenv
from flask import Flask, jsonify, render_template, request

load_dotenv()

from chatbot.knowledge import answer_from_kb  # noqa: E402
from chatbot.llm import ask_llm, llm_available  # noqa: E402
from chatbot.safety import RESPONSES, triage  # noqa: E402

app = Flask(__name__)
logging.basicConfig(level=logging.INFO)
log = logging.getLogger("heartsync.chatbot")

DISCLAIMER = "Informasi ini bersifat edukasi dan bukan pengganti diagnosis atau saran dokter."
MAX_LEN = 500
RATE_LIMIT, RATE_WINDOW = 20, 60  # 20 pesan / 60 detik / IP
_hits = defaultdict(deque)


def rate_limited(ip: str) -> bool:
    now, q = time.time(), _hits[ip]
    while q and now - q[0] > RATE_WINDOW:
        q.popleft()
    if len(q) >= RATE_LIMIT:
        return True
    q.append(now)
    return False


@app.get("/")
def index():
    return render_template("index.html")


@app.get("/api/health")
def health():
    return jsonify(status="ok", llm=llm_available())


@app.post("/api/chat")
def chat():
    if rate_limited(request.remote_addr or "unknown"):
        return jsonify(error="Terlalu banyak pesan. Coba lagi sebentar."), 429

    data = request.get_json(silent=True) or {}
    message = str(data.get("message", "")).strip()
    if not message:
        return jsonify(error="Pesan kosong."), 400
    if len(message) > MAX_LEN:
        return jsonify(error=f"Pesan maksimal {MAX_LEN} karakter."), 400

    level = triage(message)

    # 1) Kasus berisiko: jawaban tetap, TANPA LLM.
    if level in RESPONSES:
        return jsonify(reply=RESPONSES[level], level=level, source="safety", disclaimer=DISCLAIMER)

    # 2) LLM bila tersedia, kalau gagal -> fallback.
    source = "fallback"
    reply = None
    if llm_available():
        try:
            reply = ask_llm(message, data.get("history"), data.get("risk_level"))
            source = "llm"
        except Exception as exc:  # jangan bocorkan detail error ke pengguna
            log.warning("LLM gagal, memakai fallback: %s", type(exc).__name__)
    if not reply:
        reply = answer_from_kb(message)

    if level == "urgent":
        reply += (
            "\n\n⚠️ Gejala yang Anda sebutkan sebaiknya segera diperiksakan ke dokter/fasilitas kesehatan "
            "dalam waktu dekat. Jika gejala memburuk atau muncul nyeri dada/sesak, hubungi 119/112."
        )
    return jsonify(reply=reply, level=level, source=source, disclaimer=DISCLAIMER)


if __name__ == "__main__":
    app.run(debug=os.getenv("FLASK_DEBUG") == "1", port=int(os.getenv("PORT", 5000)))
