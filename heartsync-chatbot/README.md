# HeartSync Chatbot - Asisten AI Kesehatan Jantung

Chatbot customer service berkonteks kesehatan jantung untuk web HeartSync. Tujuannya membantu pasien
**mencegah kondisi memburuk** lewat edukasi pola hidup, pengingat kontrol rutin, dan deteksi gejala bahaya.

## Arsitektur
```
Pengguna -> chatbot.js -> POST /api/chat (Flask)
                              |
                  1. Validasi + rate limit
                  2. Triage keselamatan (safety.py)  -> darurat/krisis/dosis: jawaban TETAP, tanpa LLM
                  3. LLM Claude (llm.py) dengan system prompt ketat
                  4. Gagal / tanpa API key -> fallback berbasis aturan (knowledge.py)
```
Prinsip keselamatan: tidak mendiagnosis, tidak memberi dosis obat, gejala darurat selalu diarahkan ke 119/112/IGD,
pesan pengguna tidak disimpan.

## Menjalankan
```bash
python -m venv .venv && source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env        # isi ANTHROPIC_API_KEY (boleh kosong -> mode fallback)
python app.py               # buka http://127.0.0.1:5000
pytest                      # jalankan tes
```

## Integrasi ke project HeartSync
1. Salin folder `chatbot/` ke backend, dan `static/chatbot.js` + `static/chatbot.css` ke folder static.
2. Daftarkan route `/api/chat` dari `app.py` ke aplikasi Flask Anda (atau import `chat()` sebagai blueprint).
3. Di halaman web tambahkan:
```html
<link rel="stylesheet" href="/static/chatbot.css">
<script>window.HEARTSYNC_RISK = "tinggi"; // dari hasil model heart.csv (opsional)</script>
<script src="/static/chatbot.js" data-api="/api/chat" defer></script>
```

## Sebelum rilis (wajib)
- Minta **tenaga kesehatan** tim meninjau `knowledge.py` dan `SYSTEM_PROMPT`.
- Jangan commit `.env`. Tambahkan HTTPS, autentikasi, dan rate limit berbasis Redis di produksi.
- Uji dengan skenario gejala (nyeri dada, sesak, pingsan, pertanyaan dosis, prompt injection).
- Jelaskan ke pengguna bahwa chatbot adalah AI dan bukan pengganti dokter.
