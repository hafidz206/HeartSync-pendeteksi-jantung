/* HeartSync Chatbot widget - tanpa dependensi.
 * Pasang: <link rel="stylesheet" href="/static/chatbot.css">
 *         <script src="/static/chatbot.js" data-api="/api/chat" defer></script>
 * Opsional: window.HEARTSYNC_RISK = "rendah" | "sedang" | "tinggi"  (hasil deteksi risiko)
 */
(function () {
  const script = document.currentScript;
  const API = (script && script.dataset.api) || "/api/chat";
  const history = []; // hanya di memori, hilang saat halaman ditutup

  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text; // textContent -> aman dari XSS
    return e;
  };

  const fab = el("button", "hs-fab", "💬");
  fab.setAttribute("aria-label", "Buka asisten kesehatan jantung");
  const box = el("div", "hs-box");
  const head = el("div", "hs-head");
  head.append(el("span", "", "Asisten HeartSync ❤️"));
  const closeBtn = el("button", "", "×");
  closeBtn.setAttribute("aria-label", "Tutup");
  head.append(closeBtn);
  const msgs = el("div", "hs-msgs");
  const chips = el("div", "hs-chips");
  const form = el("form", "hs-form");
  const input = el("input");
  input.placeholder = "Tulis pertanyaan Anda...";
  input.maxLength = 500;
  const send = el("button", "", "Kirim");
  send.type = "submit";
  form.append(input, send);
  box.append(head, msgs, chips, form);
  document.body.append(fab, box);

  function add(role, text, extra) {
    const m = el("div", "hs-msg " + role + (extra ? " " + extra : ""), text);
    msgs.append(m);
    msgs.scrollTop = msgs.scrollHeight;
    return m;
  }

  ["Pola makan sehat jantung", "Olahraga aman", "Tanda bahaya jantung", "Cara kontrol tekanan darah"].forEach((q) => {
    const b = el("button", "", q);
    b.type = "button";
    b.onclick = () => submit(q);
    chips.append(b);
  });

  add("bot", "Halo! Saya asisten edukasi kesehatan jantung HeartSync. Saya bukan pengganti dokter. Jika ada nyeri dada atau sesak mendadak, segera hubungi 119/112.");

  async function submit(text) {
    text = text.trim();
    if (!text) return;
    add("user", text);
    input.value = "";
    send.disabled = true;
    const typing = add("bot", "Mengetik...");
    try {
      const res = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, history, risk_level: window.HEARTSYNC_RISK || null }),
      });
      const data = await res.json();
      typing.remove();
      if (!res.ok) { add("bot", data.error || "Terjadi kesalahan."); return; }
      const m = add("bot", data.reply, data.level === "emergency" || data.level === "crisis" ? "emergency" : "");
      if (data.disclaimer && data.source !== "safety") m.append(el("div", "hs-note", data.disclaimer));
      history.push({ role: "user", content: text }, { role: "assistant", content: data.reply });
    } catch (e) {
      typing.remove();
      add("bot", "Koneksi bermasalah. Jika ini darurat, hubungi 119/112.");
    } finally {
      send.disabled = false;
      input.focus();
    }
  }

  form.addEventListener("submit", (e) => { e.preventDefault(); submit(input.value); });
  fab.onclick = () => box.classList.toggle("open");
  closeBtn.onclick = () => box.classList.remove("open");
})();
