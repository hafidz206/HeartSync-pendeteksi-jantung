"""Basis pengetahuan ringkas untuk mode fallback (tanpa LLM).
Isi bersifat edukasi umum; tinjau ulang bersama tenaga kesehatan tim Anda sebelum rilis.
"""

TOPICS = [
    {
        "keys": ["makan", "diet", "garam", "gizi", "lemak", "gorengan", "makanan"],
        "answer": (
            "Pola makan sehat jantung:\n"
            "• Batasi garam (anjuran umum WHO: kurang dari 5 gram atau ±1 sendok teh per hari).\n"
            "• Kurangi gorengan, lemak jenuh, jeroan, dan makanan olahan/kemasan.\n"
            "• Perbanyak sayur, buah, kacang-kacangan, biji-bijian utuh, dan ikan.\n"
            "• Batasi gula tambahan dan minuman manis.\n"
            "Untuk menu yang tepat bagi kondisi Anda, konsultasikan dengan dokter atau ahli gizi."
        ),
    },
    {
        "keys": ["olahraga", "latihan", "aktivitas", "jalan", "senam", "gerak"],
        "answer": (
            "Aktivitas fisik:\n"
            "• Secara umum orang dewasa dianjurkan aktivitas intensitas sedang ±150 menit/minggu (mis. jalan cepat).\n"
            "• Mulai pelan-pelan dan naikkan bertahap.\n"
            "• Berhenti dan cari pertolongan jika muncul nyeri dada, sesak, atau pusing berat.\n"
            "Pasien jantung sebaiknya meminta izin dan batas intensitas dari dokter sebelum mulai olahraga."
        ),
    },
    {
        "keys": ["rokok", "merokok", "vape", "alkohol"],
        "answer": (
            "Berhenti merokok adalah salah satu langkah paling berdampak untuk melindungi jantung. "
            "Hindari juga asap rokok orang lain dan batasi alkohol. Dokter dapat membantu dengan program berhenti merokok."
        ),
    },
    {
        "keys": ["tekanan darah", "tensi", "hipertensi", "darah tinggi"],
        "answer": (
            "Tekanan darah:\n"
            "• Ukur rutin di waktu yang sama dan catat hasilnya (bisa lewat fitur pemantauan HeartSync).\n"
            "• Kurangi garam, jaga berat badan, kelola stres, dan konsumsi obat sesuai resep.\n"
            "• Segera periksa jika tekanan darah sangat tinggi disertai nyeri dada, sesak, sakit kepala hebat, atau lemah satu sisi."
        ),
    },
    {
        "keys": ["kolesterol", "lipid", "ldl", "trigliserida"],
        "answer": (
            "Kolesterol: kurangi lemak jenuh/trans, perbanyak serat, aktif bergerak, dan cek profil lipid berkala. "
            "Target kolesterol berbeda tiap orang, jadi diskusikan dengan dokter Anda."
        ),
    },
    {
        "keys": ["stres", "cemas", "tidur", "insomnia", "begadang"],
        "answer": (
            "Stres dan tidur memengaruhi jantung. Usahakan tidur 7-9 jam, jadwal tidur teratur, batasi kafein sore hari, "
            "dan coba relaksasi (napas dalam, jalan santai). Jika cemas berkepanjangan, bicaralah dengan profesional."
        ),
    },
    {
        "keys": ["berat badan", "obesitas", "gemuk", "bmi", "diabetes", "gula darah"],
        "answer": (
            "Menjaga berat badan ideal dan gula darah terkontrol menurunkan beban jantung. "
            "Fokus pada porsi seimbang, aktivitas rutin, dan kontrol gula darah sesuai arahan dokter."
        ),
    },
    {
        "keys": ["kontrol", "jadwal", "dokter", "konsultasi", "periksa"],
        "answer": (
            "Kontrol rutin ke dokter sangat penting. Siapkan catatan tekanan darah/detak jantung, daftar obat, "
            "gejala baru, dan pertanyaan Anda. Jangan menunda kontrol meskipun merasa sehat."
        ),
    },
    {
        "keys": ["gejala", "tanda", "waspada", "bahaya"],
        "answer": (
            "Tanda bahaya yang butuh pertolongan SEGERA: nyeri/tekanan di dada, nyeri menjalar ke lengan/rahang/punggung, "
            "sesak mendadak, keringat dingin, pingsan, atau lemah satu sisi tubuh. Hubungi 119/112 atau ke IGD."
        ),
    },
]

FALLBACK = (
    "Saya asisten edukasi kesehatan jantung HeartSync. Saya bisa membantu seputar pola makan, olahraga, "
    "berhenti merokok, tekanan darah, kolesterol, stres/tidur, dan persiapan konsultasi. "
    "Silakan tanyakan salah satu topik tersebut, atau hubungi tenaga kesehatan untuk kondisi spesifik Anda."
)


def answer_from_kb(message: str) -> str:
    text = message.lower()
    best, best_score = None, 0
    for topic in TOPICS:
        score = sum(1 for k in topic["keys"] if k in text)
        if score > best_score:
            best, best_score = topic, score
    return best["answer"] if best else FALLBACK
