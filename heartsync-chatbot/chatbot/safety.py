"""Lapisan keselamatan (triage) - dijalankan SEBELUM LLM.

Gejala darurat jantung tidak boleh diserahkan ke LLM: balasan harus cepat,
konsisten, dan selalu mengarahkan pasien ke layanan darurat.
"""
import re
import unicodedata

EMERGENCY_NUMBER_TEXT = "119 (ambulans) atau 112 (darurat umum)"

# Gejala yang langsung dianggap darurat.
EMERGENCY_PATTERNS = [
    r"nyeri dada", r"sakit dada",
    r"dada (saya )?(terasa )?(sakit|nyeri|sesak|berat|tertekan|ditekan|panas)",
    r"dada (seperti )?(ditindih|diremas|terikat)",
    r"serangan jantung", r"jantung (saya )?berhenti",
    r"sesak (napas|nafas)( berat| mendadak| hebat)?",
    r"pingsan", r"tidak sadar", r"kehilangan kesadaran",
    r"keringat dingin", r"bibir (biru|membiru)",
    r"nyeri (menjalar|menyebar)", r"(lengan|tangan) kiri (saya )?(sakit|nyeri|kebas|mati rasa)",
    r"rahang (sakit|nyeri)", r"wajah (mencong|miring|turun)", r"bicara (pelo|cadel mendadak)",
    r"lemah (sebelah|satu sisi)", r"stroke",
]

# Gejala yang perlu pemeriksaan segera (belum tentu darurat, tapi jangan ditunda).
URGENT_PATTERNS = [
    r"berdebar", r"kaki (saya )?(bengkak|membengkak)", r"bengkak di (kaki|pergelangan)",
    r"mudah lelah", r"pusing (berat|terus)", r"berat badan naik (cepat|drastis)",
    r"sesak saat (tidur|berbaring)",
]

CRISIS_PATTERNS = [r"bunuh diri", r"mengakhiri hidup", r"tidak ingin hidup", r"ingin mati"]

DOSAGE_PATTERNS = [
    r"\bdosis\b", r"berapa (butir|tablet|mg)", r"boleh (berhenti|stop) (minum )?obat",
    r"(ganti|ubah|tambah|kurangi) (dosis|obat)", r"lewatkan obat", r"lupa minum obat",
    r"berhenti minum obat",
]


def _normalize(text: str) -> str:
    text = unicodedata.normalize("NFKC", text).lower()
    return re.sub(r"\s+", " ", text).strip()


def _match(patterns, text) -> bool:
    return any(re.search(p, text) for p in patterns)


def triage(message: str) -> str:
    """Return: 'crisis' | 'emergency' | 'dosage' | 'urgent' | 'normal'."""
    text = _normalize(message)
    if _match(CRISIS_PATTERNS, text):
        return "crisis"
    if _match(EMERGENCY_PATTERNS, text):
        return "emergency"
    if _match(DOSAGE_PATTERNS, text):
        return "dosage"
    if _match(URGENT_PATTERNS, text):
        return "urgent"
    return "normal"


RESPONSES = {
    "emergency": (
        "⚠️ GEJALA INI BISA MENANDAKAN KONDISI DARURAT JANTUNG.\n\n"
        f"1. Segera hubungi {EMERGENCY_NUMBER_TEXT} atau minta orang terdekat membawa Anda ke IGD terdekat.\n"
        "2. Hentikan aktivitas, duduk atau berbaring setengah duduk, dan tetap tenang.\n"
        "3. Jangan menyetir sendiri.\n"
        "4. Jika dokter sebelumnya sudah memberi resep obat darurat, gunakan sesuai petunjuk dokter.\n\n"
        "Jangan menunggu gejala hilang sendiri. Saya tidak bisa menggantikan penanganan medis langsung."
    ),
    "crisis": (
        "Saya turut prihatin Anda sedang merasa seberat ini. Anda tidak sendirian.\n\n"
        f"Jika Anda dalam bahaya sekarang, hubungi {EMERGENCY_NUMBER_TEXT} atau datang ke IGD terdekat. "
        "Mohon hubungi keluarga/teman tepercaya agar menemani Anda, dan pertimbangkan berbicara dengan psikolog atau psikiater."
    ),
    "dosage": (
        "Untuk dosis, penggantian, atau penghentian obat, saya tidak dapat memberi saran karena harus disesuaikan "
        "dengan kondisi Anda oleh dokter/apoteker. Jangan menghentikan obat jantung sendiri karena bisa berbahaya. "
        "Silakan hubungi dokter atau apoteker Anda; saya bisa membantu menyiapkan daftar pertanyaan untuk konsultasi."
    ),
}
