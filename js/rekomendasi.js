/* Halaman Rekomendasi
   Isi makanan dan olahraga masih statis di rekomendasi.html sesuai desain.
   Database rekomendasi per tingkat risiko disimpan di sini untuk dipakai nanti. */
window.HS_RECOMMENDATIONS = {
    rendah: {
        m: ['Perbanyak sayur, buah, dan biji-bijian utuh', 'Pilih ikan atau sumber protein tanpa lemak', 'Batasi gula tambahan dan konsumsi garam berlebih'],
        o: ['Olahraga aerobik minimal 150 menit/minggu', 'Jalan kaki santai 30 menit setiap hari', 'Latihan kekuatan otot 2 kali/minggu'],
        t: ['Tidur berkualitas 7 - 8 jam per malam', 'Jaga konsistensi jadwal tidur & bangun', 'Hindari paparan gawai 1 jam sebelum tidur']
    },
    sedang: {
        m: ['Kurangi konsumsi gorengan dan makanan olahan', 'Utamakan sayuran hijau, buah, dan serat larut', 'Batasi asupan garam maksimal 1 sendok teh/hari'],
        o: ['Jalan cepat 30 menit, 5 kali per minggu', 'Hindari aktivitas berat yang dilakukan mendadak', 'Pantau detak jantung saat berolahraga secara teratur'],
        t: ['Tidur cukup 7 - 8 jam setiap malam', 'Kurangi asupan kafein setelah sore hari', 'Lakukan teknik relaksasi untuk mengelola stres']
    },
    tinggi: {
        m: ['Terapkan pola makan rendah lemak jenuh dan rendah garam', 'Hindari gorengan, santan kental, dan jeroan', 'Perbanyak asupan sayur, buah segar, dan ikan beromega 3'],
        o: ['Mulai dengan jalan kaki ringan 15-20 menit per hari', 'Konsultasikan program olahraga yang aman ke dokter', 'Segera istirahat bila merasakan nyeri dada atau napas sesak'],
        t: ['Tidur 7 - 8 jam, atur posisi kepala lebih tinggi bila sesak', 'Hindari begadang dan aktivitas berat di malam hari', 'Lakukan pemeriksaan kesehatan berkala ke dokter spesialis']
    },
    terdiagnosa: {
        m: ['Ikuti panduan diet ketat yang dianjurkan oleh dokter', 'Batasi garam, gula, dan makanan berkolesterol tinggi', 'Minum obat resep secara disiplin dan tepat waktu'],
        o: ['Lakukan aktivitas fisik ringan sesuai rekomendasi medis', 'Jangan memaksakan diri bila merasa cepat lelah', 'Segera cari pertolongan medis jika keluhan bertambah berat'],
        t: ['Tidur cukup 7 - 8 jam per hari untuk pemulihan tubuh', 'Jaga jadwal kontrol rutin ke fasilitas pelayanan kesehatan', 'Hindari situasi yang memicu stres emosional berlebih']
    }
};
