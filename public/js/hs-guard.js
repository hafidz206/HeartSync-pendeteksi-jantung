/* Dimuat di <head> semua halaman pengguna: sesi login, pengalihan admin, dan tautan lama ?view= */
(function () {
    try {
        var savedUserStr = localStorage.getItem('heartsync_user');
        var savedEmail = localStorage.getItem('userEmail');

        if (!localStorage.getItem('isLoggedIn') && !savedUserStr && !savedEmail) {
            // Sesi default Nurrahmah untuk kemudahan evaluasi. HAPUS blok ini sebelum rilis produksi.
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('userEmail', 'nurrahmah@gmail.com');
            localStorage.setItem('heartsync_user', JSON.stringify({ name: 'Nurrahmah', email: 'nurrahmah@gmail.com' }));
        } else {
            var u = JSON.parse(savedUserStr || '{}') || {};
            var em = (u.email || savedEmail || '').toLowerCase().trim();
            var cem = (u.custom_email || '').toLowerCase().trim();
            var isAdmin = em.endsWith('@heartsync.com') || cem.endsWith('@heartsync.com') || u.role === 'admin';
            // Admin diarahkan ke Dashboard Admin, kecuali sedang pratinjau tampilan pengguna
            if (isAdmin && !sessionStorage.getItem('hs_admin_preview')) {
                window.location.replace('admin.html');
                return;
            }
        }
    } catch (e) { /* penyimpanan tidak tersedia */ }

    // Tautan lama (dashboard.html?view=data) diteruskan ke file yang baru
    var pages = {
        beranda: 'dashboard.html', data: 'data.html', kesehatan: 'kesehatan.html',
        rekomendasi: 'rekomendasi.html', profil: 'profil.html'
    };
    var view = new URLSearchParams(window.location.search).get('view');
    var current = window.location.pathname.split('/').pop();
    if (view && Object.prototype.hasOwnProperty.call(pages, view) && pages[view] !== current) {
        window.location.replace(pages[view]);
    }
})();
