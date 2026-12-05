/* ========================================================
   HEARTSYNC - KOMPONEN & DATA BERSAMA
   Navbar, hero, footer, data pengukuran, risiko, API, toast, ekspor PDF.
   Memakai storage / getCurrentUser / getApiUrl dari global.js bila tersedia.
   ======================================================== */
(() => {
    'use strict';

    /* ---------- Helper dari global.js (dengan cadangan) ---------- */
    const localStore = {
        get(key, fallback = null) {
            try {
                const raw = localStorage.getItem(key);
                return raw === null ? fallback : JSON.parse(raw);
            } catch (e) { return fallback; }
        },
        set(key, value) {
            try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* diabaikan */ }
        },
        remove(key) {
            try { localStorage.removeItem(key); } catch (e) { /* diabaikan */ }
        }
    };
    const store = typeof storage !== 'undefined' ? storage : localStore;
    const apiUrl = (path) => (typeof getApiUrl === 'function' ? getApiUrl(path) : `../api/${path}`);

    // Sinkronisasi status login dari localStorage
    if (!localStorage.getItem('userEmail') && localStorage.getItem('heartsync_user')) {
        const u = store.get('heartsync_user');
        if (u && u.email) {
            localStorage.setItem('userEmail', u.email);
            localStorage.setItem('isLoggedIn', 'true');
        }
    }

    const readUser = () => {
        const u = typeof getCurrentUser === 'function' ? getCurrentUser() : null;
        return u || store.get('heartsync_user') || {};
    };
    const user = readUser();
    const userName = user.name || user.nama || 'Nurrahmah';
    const userEmail = user.email || localStorage.getItem('userEmail') || 'nurrahmah@gmail.com';

    const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

    /* ---------- Data pengukuran ---------- */
    const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    const pad = (n) => String(n).padStart(2, '0');

    // Format "12 Okt 2026, 08:30"
    const formatDate = (date) => {
        const d = date instanceof Date ? date : new Date(date);
        return `${pad(d.getDate())} ${MONTHS[d.getMonth()]} ${d.getFullYear()}, ${pad(d.getHours())}:${pad(d.getMinutes())}`;
    };

    const parseDate = (text) => {
        const m = String(text).match(/^(\d{1,2}) ([A-Za-z]{3}) (\d{4}), (\d{1,2}):(\d{2})/);
        if (m) {
            const month = MONTHS.findIndex((x) => x.toLowerCase() === m[2].toLowerCase());
            if (month >= 0) return new Date(+m[3], month, +m[1], +m[4], +m[5]);
        }
        const d = new Date(text);
        return Number.isNaN(d.getTime()) ? null : d;
    };

    // Data contoh awal (sama dengan tabel pada desain)
    const SEED = { t: '12 Okt 2026, 08:30', hr: 72, bp: '110/70', gl: 95, wt: 52 };
    const isSeed = (r) => Object.keys(SEED).every((k) => String(r[k]) === String(SEED[k]));

    // Angka ringkasan pada desain, tampil selama belum ada data asli
    const DEMO = {
        latest: { t: '21 okt 2026, 08:30', hr: 79, bp: '110/70', gl: 98, wt: 52 },
        avg: { hr: '76 bpm', bp: '112/72 mmHg', gl: '100 mg/dl', wt: '52 kg' }
    };

    const loadLogs = () => {
        let list = store.get('hs_log', null);
        if (!Array.isArray(list) || !list.length) {
            list = Array.from({ length: 7 }, () => ({ ...SEED }));
            store.set('hs_log', list);
        }
        return list;
    };
    let logs = loadLogs();
    let risk = store.get('heartsync_risk', null) || { lv: 'sedang', pct: 40 };

    const RISK_LABELS = { rendah: 'Rendah', sedang: 'Sedang', tinggi: 'Tinggi', terdiagnosa: 'Terdiagnosa' };

    const getRisk = () => ({
        level: risk.lv,
        label: RISK_LABELS[risk.lv] || 'Sedang',
        pct: Math.min(100, Math.max(5, Number(risk.pct) || 40))
    });

    // Status vitalitas berdasarkan batas yang dipakai aplikasi
    const getVitalStatus = (entry) => {
        if (!entry) return ['Normal', ''];
        const [sys = 110, dia = 70] = String(entry.bp || '110/70').split('/').map(Number);
        const hr = Number(entry.hr) || 72;
        const gl = Number(entry.gl) || 95;
        if (hr > 110 || hr < 50 || sys >= 140 || dia >= 90 || gl >= 180) return ['Tinggi', 'bad'];
        if (hr > 100 || hr < 60 || sys >= 130 || gl >= 140 || sys < 90) return ['Waspada', 'warn'];
        return ['Normal', ''];
    };

    // Pengukuran terbaru dan rata-rata
    const getSummary = () => {
        if (logs.every(isSeed)) return DEMO;
        const total = logs.reduce((sum, r) => {
            const [sys, dia] = String(r.bp || '110/70').split('/').map(Number);
            sum.hr += Number(r.hr) || 72;
            sum.sys += sys || 110;
            sum.dia += dia || 70;
            sum.gl += Number(r.gl) || 95;
            sum.wt += Number(r.wt) || 52;
            return sum;
        }, { hr: 0, sys: 0, dia: 0, gl: 0, wt: 0 });
        const avg = (v) => Math.round(v / logs.length);
        return {
            latest: logs[0],
            avg: {
                hr: `${avg(total.hr)} bpm`,
                bp: `${avg(total.sys)}/${avg(total.dia)} mmHg`,
                gl: `${avg(total.gl)} mg/dl`,
                wt: `${avg(total.wt)} kg`
            }
        };
    };

    /* ---------- Deret grafik per periode (data contoh tidak digambar) ---------- */
    const PERIODS = {
        mingguan: { name: 'Mingguan', option: 'Minggu ini', labels: ['Ming', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'] },
        bulanan: { name: 'Bulanan', option: 'Bulan ini', labels: ['Minggu 1', 'Minggu 2', 'Minggu 3', 'Minggu 4'] },
        tahunan: { name: 'Tahunan', option: 'Tahun ini', labels: MONTHS }
    };

    const getSeries = (period) => {
        const now = new Date();
        const weekStart = new Date(now.getFullYear(), now.getMonth(), now.getDate() - now.getDay());
        const weekEnd = new Date(weekStart.getFullYear(), weekStart.getMonth(), weekStart.getDate() + 7);
        const { labels } = PERIODS[period];
        const out = { labels, hr: [], sys: [], gl: [] };
        ['hr', 'sys', 'gl'].forEach((k) => { out[k] = Array(labels.length).fill(null); });

        logs.filter((r) => !isSeed(r))
            .map((r) => ({ r, d: parseDate(r.t) }))
            .filter(({ d }) => {
                if (!d) return false;
                if (period === 'mingguan') return d >= weekStart && d < weekEnd;
                if (d.getFullYear() !== now.getFullYear()) return false;
                return period === 'tahunan' || d.getMonth() === now.getMonth();
            })
            .sort((a, b) => a.d - b.d) // nilai terbaru pada tiap slot yang dipakai
            .forEach(({ r, d }) => {
                let i = d.getMonth();
                if (period === 'mingguan') i = d.getDay();
                if (period === 'bulanan') i = Math.min(3, Math.floor((d.getDate() - 1) / 7));
                out.hr[i] = Number(r.hr);
                out.sys[i] = parseInt(r.bp, 10);
                out.gl[i] = Number(r.gl);
            });
        return out;
    };

    /* ---------- Pembaruan tampilan ---------- */
    const listeners = [];
    const subscribe = (fn) => { listeners.push(fn); fn(); };
    const notify = () => {
        renderUserRisk();
        listeners.forEach((fn) => fn());
    };

    const setText = (selector, text) => {
        document.querySelectorAll(selector).forEach((el) => { el.textContent = text; });
    };

    // Mengisi kartu Detak Jantung, Tekanan Darah, Gula Darah, Berat Badan
    const renderVitals = () => {
        const { latest } = getSummary();
        const values = {
            hr: `${latest.hr} Bpm`, bp: `${latest.bp} mmHg`,
            gl: `${latest.gl} mg/dl`, wt: `${latest.wt} kg`
        };
        Object.entries(values).forEach(([key, value]) => setText(`[data-vital="${key}"]`, value));
        const [status, tone] = getVitalStatus(latest);
        document.querySelectorAll('[data-vital-badge]').forEach((el) => {
            el.textContent = status;
            el.className = `badge${tone ? ` badge--${tone}` : ''}`;
        });
        setText('[data-vital-time]', `Terakhir di perbarui ${latest.t}`);
    };

    const renderTable = () => {
        const body = document.getElementById('history-body');
        if (!body) return;
        if (!logs.length) {
            body.innerHTML = '<tr><td colspan="6">Belum ada catatan. Tambahkan pengukuran lewat halaman Data.</td></tr>';
            return;
        }
        body.innerHTML = logs.slice(0, 15).map((r) => {
            const [status, tone] = getVitalStatus(r);
            return `
            <tr>
                <td>${esc(r.t)}</td>
                <td>${esc(r.hr)} bpm</td>
                <td>${esc(r.bp)} mmHg</td>
                <td>${esc(r.gl)} mg/dl</td>
                <td>${esc(r.wt)} kg</td>
                <td><span class="badge${tone ? ` badge--${tone}` : ''}">${status}</span></td>
            </tr>`;
        }).join('');
    };

    /* ---------- Toast ---------- */
    const toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    document.body.appendChild(toast);
    let toastTimer;
    const showToast = (message, duration = 3000) => {
        toast.textContent = message;
        toast.classList.add('is-visible');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove('is-visible'), duration);
    };

    /* ---------- API PHP ---------- */
    const currentEmail = () => localStorage.getItem('userEmail') || (store.get('heartsync_user') || {}).email;

    async function simpanPengukuran(bpm, statusKondisi, bp = null, gl = null, wt = null) {
        try {
            const response = await fetch(apiUrl('save_measurement.php'), {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email: currentEmail(),
                    heart_rate: bpm,
                    status: statusKondisi,
                    tekanan_darah: bp,
                    gula_darah: gl,
                    berat_badan: wt
                })
            });
            const result = await response.json();
            if (result.success) console.log('Pengukuran tersimpan di DB server.');
        } catch (error) {
            console.warn('API save_measurement offline / fallback lokal digunakan.');
        }
    }

    async function muatRiwayatUser() {
        const email = currentEmail();
        if (!email) return;
        try {
            const response = await fetch(apiUrl(`get_history.php?email=${encodeURIComponent(email)}`));
            const result = await response.json();
            if (!result.success) return;

            if (result.user && result.user.nama) {
                const cur = store.get('heartsync_user', {});
                store.set('heartsync_user', { ...cur, ...result.user });
                const nameEl = document.querySelector('.user__name');
                if (nameEl) nameEl.textContent = result.user.nama;
                const heroGreeting = document.querySelector('.hero__greeting');
                if (heroGreeting) heroGreeting.textContent = `Halo, ${result.user.nama}`;
            }

            if (Array.isArray(result.pengukuran)) {
                logs = result.pengukuran.map((item) => {
                    const d = new Date(item.created_at);
                    return {
                        t: Number.isNaN(d.getTime()) ? item.created_at : formatDate(d),
                        hr: Number(item.heart_rate) || 72,
                        bp: item.tekanan_darah || '110/70',
                        gl: Number(item.gula_darah) || 95,
                        wt: Number(item.berat_badan) || 52
                    };
                });
                store.set('hs_log', logs);
            }

            if (result.kuesioner && result.kuesioner.length > 0) {
                const quiz = result.kuesioner[0];
                const sc = Number(quiz.score) || 0;
                const lv = (quiz.result_text || 'sedang').toLowerCase();
                risk = { lv, pct: Math.min(95, Math.max(5, Math.round((sc / 24) * 100))), sc };
                store.set('heartsync_risk', risk);
            }
            notify();
        } catch (error) {
            console.log('Menggunakan data vitalitas lokal/demo.');
        }
    }
    window.simpanPengukuran = simpanPengukuran;
    window.muatRiwayatUser = muatRiwayatUser;

    const addEntry = ({ hr, bp, gl, wt }) => {
        const entry = { t: formatDate(new Date()), hr, bp, gl, wt };
        logs = [entry, ...logs].slice(0, 30);
        store.set('hs_log', logs);
        simpanPengukuran(hr, getVitalStatus(entry)[0], bp, gl, wt);
        notify();
    };

    const logout = () => {
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('userEmail');
        store.remove('heartsync_user');
        try { sessionStorage.removeItem('hs_admin_preview'); } catch (e) { /* diabaikan */ }
        showToast('Anda telah keluar.');
        setTimeout(() => { window.location.href = 'login.html'; }, 600);
    };

    /* ---------- Navbar, hero, footer ---------- */
    const page = document.body.dataset.page;
    const NAV = [
        ['beranda', 'Beranda', 'dashboard.html', 132],
        ['data', 'Data', 'data.html', 100],
        ['kesehatan', 'Kesehatan', 'kesehatan.html', 132],
        ['rekomendasi', 'Rekomendasi', 'rekomendasi.html', 164],
        ['profil', 'Profil', 'profil.html', 100]
    ];

    const header = document.getElementById('site-header');
    header.innerHTML = `
        <div class="container header__inner">
            <a class="brand" href="dashboard.html">
                <img src="/assets/hs/logo.png" width="30" height="29" alt="">
                <span>HeartSync</span>
            </a>
            <nav class="nav" aria-label="Menu utama">${NAV.map(([id, label, href]) => `
                <a class="nav__link${id === page ? ' is-active' : ''}" href="${href}"${id === page ? ' aria-current="page"' : ''}>${label}</a>`).join('')}
            </nav>
            <a class="user" href="profil.html" title="Buka Profil Pengguna">
                <span class="user__info">
                    <span class="user__name">${esc(userName)}</span>
                    <span class="user__risk"></span>
                </span>
                <img class="user__avatar" src="/assets/hs/avatar.png" width="34" height="34" alt="Foto profil ${esc(userName)}">
            </a>
        </div>`;

    function renderUserRisk() {
        const el = header.querySelector('.user__risk');
        // Tampil "Rendah" bila level tidak dikenal, sama seperti perilaku sebelumnya
        if (el) el.textContent = `Resiko ${RISK_LABELS[risk.lv] || 'Rendah'}`;
    }
    renderUserRisk();

    // Di layar kecil, geser menu agar halaman aktif terlihat
    const nav = header.querySelector('.nav');
    const activeLink = nav.querySelector('.is-active');
    if (activeLink) {
        const a = activeLink.getBoundingClientRect();
        const n = nav.getBoundingClientRect();
        nav.scrollLeft += a.left - n.left - (n.width - a.width) / 2;
    }

    const record = {
        title: 'Rekam dan Pantau Riwayat Kesehatanmu!',
        text: 'Lihat perkembangan grafik vitalitas tubuhmu secara teratur untuk keputusan pola hidup yang lebih tepat.'
    };
    const HERO = {
        beranda: {
            title: 'Jaga Jantungmu, Mulai dari Sekarang!',
            text: 'Kenali kondisi tubuhmu, terapkan pola hidup sehat, dan temukan rekomendasi aktivitas yang sesuai untukmu.'
        },
        data: record,
        kesehatan: record,
        rekomendasi: { title: 'Rekomendasi Untukmu!', text: record.text }
    };

    const hero = document.getElementById('hero');
    if (hero && HERO[page]) {
        hero.innerHTML = `
            <div class="hero__content">
                <p class="hero__greeting">Halo, ${esc(userName)}</p>
                <h1 class="hero__title">${HERO[page].title}</h1>
                <p class="hero__text">${HERO[page].text}</p>
            </div>
            <div class="hero__visual">
                <svg class="hero__geo" viewBox="0 0 210 156" fill="none" aria-hidden="true">
                    <circle cx="105" cy="78" r="62" stroke="rgba(255,255,255,0.16)" stroke-width="1" stroke-dasharray="4 4"/>
                    <circle cx="105" cy="78" r="44" stroke="rgba(255,255,255,0.24)" stroke-width="1"/>
                    <path d="M10 78h26M174 78h26M105 8v14" stroke="rgba(255,255,255,0.28)" stroke-width="1"/>
                    <path d="M12 124h18l8-16 10 24 8-18 6 10h16" stroke="rgba(255,255,255,0.45)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                <img class="hero__image" src="/assets/hs/dokter.png" width="167" height="150" alt="Dokter HeartSync">
            </div>`;
    }

    const footer = document.getElementById('site-footer');
    if (footer) {
        footer.innerHTML = `
            <div class="container footer__inner">
                <div>
                    <h2>TENTANG APLIKASI</h2>
                    <p>HeartSync adalah aplikasi yang dirancang untuk membantu pengguna mengenali risiko kesehatan jantung, memantau data kesehatan, serta mendapatkan rekomendasi pola makan, aktivitas fisik, dan waktu tidur untuk mendukung gaya hidup yang lebih sehat.</p>
                </div>
                <div class="footer__contact">
                    <h2>MORE INFORMATION</h2>
                    <a href="mailto:HeartSync@gmail.com">HeartSync@gmail.com</a>
                    <span>@HeartSync_</span>
                </div>
            </div>`;
    }

    /* Pasang ikon pada semua elemen [data-icon] */
    document.querySelectorAll('[data-icon]').forEach((el) => {
        el.innerHTML = window.ICONS[el.dataset.icon] || '';
    });

    /* Tombol Ekspor PDF dan menu yang belum memiliki halaman */
    document.addEventListener('click', (e) => {
        if (e.target.closest('[data-print]')) {
            showToast('Menyiapkan dokumen PDF untuk diunduh...');
            setTimeout(() => window.print(), 300);
        }
        const soon = e.target.closest('[data-soon]');
        if (soon) showToast(`Menu "${soon.dataset.soon}" belum tersedia.`);
    });

    /* Tombol kembali untuk admin yang sedang pratinjau tampilan pengguna */
    const adminEmail = (localStorage.getItem('userEmail') || '').toLowerCase().trim();
    if (adminEmail.endsWith('@heartsync.com') || String(user.role || '').toLowerCase() === 'admin') {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'admin-return';
        btn.textContent = '⚙️ Kembali ke Admin Workspace';
        btn.addEventListener('click', () => {
            try { sessionStorage.removeItem('hs_admin_preview'); } catch (e) { /* diabaikan */ }
            window.location.href = 'admin.html';
        });
        document.body.appendChild(btn);
    }

    window.HS = {
        userName, userEmail, PERIODS,
        getSummary, getSeries, getRisk,
        subscribe, setText, renderVitals, renderTable,
        addEntry, showToast, logout
    };

    muatRiwayatUser();
})();
