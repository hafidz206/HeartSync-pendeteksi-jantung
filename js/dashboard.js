/* ========================================================
   HEARTSYNC - BERANDA (dashboard.html)
   1. Halaman Beranda pengguna
   2. Controller admin (dipertahankan dari versi sebelumnya)
   ======================================================== */

// ========================================================
// 1. BERANDA PENGGUNA
// ========================================================
function initBeranda() {
    const HS = window.HS;

    /* Grafik detak jantung */
    const chart = window.createChart(document.getElementById('heart-chart'), {
        min: 30, max: 120, step: 30, rowGap: 34, plotLeft: 44
    });
    const period = document.getElementById('period');

    const render = () => {
        const { avg, latest } = HS.getSummary();
        HS.renderVitals();
        HS.setText('[data-risk-label]', HS.getRisk().label);
        HS.setText('[data-last-update]', latest.t);
        Object.entries(avg).forEach(([key, value]) => HS.setText(`[data-avg="${key}"]`, value));

        const series = HS.getSeries(period.value);
        chart.labels = series.labels;
        chart.series = [{ name: 'Detak Jantung', color: '#e9373d', values: series.hr }];
        chart.render();
    };
    period.addEventListener('change', render);
    HS.subscribe(render);

    initSleepTimer();
}

/* Sleep timer: tetap berjalan saat pindah halaman karena waktu selesai disimpan */
function initSleepTimer() {
    const HS = window.HS;
    const DURATION = 7.5 * 60 * 60; // detik (07:30:00)
    const KEY = 'hs_sleep';
    const display = document.getElementById('timer');
    const startBtn = document.getElementById('timer-start');
    const startLabel = startBtn.querySelector('span:last-child');
    const startIcon = startBtn.querySelector('[data-icon]');
    let remaining = DURATION;
    let endAt = null;
    let interval = null;

    const pad = (n) => String(n).padStart(2, '0');
    const save = () => {
        try { localStorage.setItem(KEY, JSON.stringify({ remaining, endAt })); } catch (e) { /* diabaikan */ }
    };
    const draw = () => {
        display.textContent = `${pad(Math.floor(remaining / 3600))} : ${pad(Math.floor((remaining % 3600) / 60))} : ${pad(remaining % 60)}`;
        const running = endAt !== null;
        startLabel.textContent = running ? 'Jeda' : (remaining < DURATION ? 'Lanjutkan' : 'Mulai Tidur');
        startIcon.classList.toggle('is-pause', running);
        startIcon.innerHTML = running ? '' : window.ICONS.play;
    };
    const stop = () => {
        clearInterval(interval);
        interval = null;
        endAt = null;
    };
    /* Dihitung dari jam sistem agar tetap akurat saat tab tidak aktif */
    const tick = () => {
        remaining = Math.max(0, Math.ceil((endAt - Date.now()) / 1000));
        if (remaining === 0) {
            stop();
            remaining = DURATION;
            save();
            HS.showToast('Waktu tidur selesai! Kebugaran tubuh Anda telah terpulihkan.');
        }
        draw();
    };
    const run = () => { interval = setInterval(tick, 250); };

    startBtn.addEventListener('click', () => {
        if (endAt !== null) {
            remaining = Math.max(0, Math.ceil((endAt - Date.now()) / 1000));
            stop();
            HS.showToast('Timer tidur dijeda.');
        } else {
            endAt = Date.now() + remaining * 1000;
            run();
            HS.showToast('Timer tidur dimulai! Selamat beristirahat.');
        }
        save();
        draw();
    });

    document.getElementById('timer-reset').addEventListener('click', () => {
        stop();
        remaining = DURATION;
        save();
        draw();
        HS.showToast('Timer tidur dikembalikan ke 07:30:00.');
    });

    try {
        const saved = JSON.parse(localStorage.getItem(KEY));
        if (saved && Number.isFinite(saved.remaining)) {
            remaining = saved.remaining;
            endAt = Number.isFinite(saved.endAt) ? saved.endAt : null;
        }
    } catch (e) { /* mulai dari awal */ }
    if (endAt !== null) {
        run();
        tick();
    } else {
        draw();
    }
}

/* Dipanggil tombol "tampilan pengguna" di panel admin: buka Beranda dalam mode pratinjau */
function initUserDashboard() {
    if (document.body.dataset.page) return; // sudah berada di halaman pengguna
    try { sessionStorage.setItem('hs_admin_preview', '1'); } catch (e) { /* diabaikan */ }
    window.location.href = 'dashboard.html';
}

// ========================================================
// 2. ADMIN DASHBOARD CONTROLLER (MOCKUP COMPATIBILITY)
// ========================================================
function initAdminDashboard(currentUser) {
    currentUser = currentUser || getCurrentUser() || {};
    const adminName = currentUser.nama || currentUser.name || 'Administrator';
    const firstName = adminName.split(' ')[0];
    const topbarName = document.getElementById('topbarAdminName');
    const avatarCol = document.getElementById('adminAvatarCol');
    const greetingEl = document.getElementById('bannerGreeting');

    if (topbarName) topbarName.textContent = adminName;
    if (avatarCol) avatarCol.textContent = firstName.charAt(0).toUpperCase();

    const hour = new Date().getHours();
    let greeting = 'Selamat siang';
    if (hour >= 4 && hour < 11) greeting = 'Selamat pagi';
    else if (hour >= 11 && hour < 15) greeting = 'Selamat siang';
    else if (hour >= 15 && hour < 18) greeting = 'Selamat sore';
    else greeting = 'Selamat malam';
    if (greetingEl) greetingEl.textContent = `${greeting}, ${firstName}!`;

    const sidebar = document.getElementById('sidebar');
    const sidebarToggle = document.getElementById('sidebarToggle');
    if (sidebarToggle && sidebar) {
        sidebarToggle.onclick = () => sidebar.classList.toggle('open');
    }

    const adminLogoutBtn = document.getElementById('adminLogoutBtn');
    if (adminLogoutBtn) {
        adminLogoutBtn.onclick = () => {
            if (confirm('Apakah Anda yakin ingin keluar dari panel admin?')) {
                localStorage.removeItem('isLoggedIn');
                localStorage.removeItem('userEmail');
                storage.remove('heartsync_user');
                window.location.href = 'login.html';
            }
        };
    }

    const toggleUserViewBtn = document.getElementById('toggleUserViewBtn');
    if (toggleUserViewBtn) {
        toggleUserViewBtn.onclick = () => {
            document.body.classList.remove('mode-admin');
            document.body.classList.add('mode-user');
            initUserDashboard(currentUser);
        };
    }

    const navLinks = document.querySelectorAll('.sidebar-nav .nav-link');
    const viewRingkasan = document.getElementById('view-ringkasan');
    const viewDataUser = document.getElementById('view-data-user');
    const bcTitle = document.getElementById('bcCurrentTitle');

    function switchAdminTab(tabId) {
        navLinks.forEach(link => {
            if (link.dataset.tab === tabId) link.classList.add('active');
            else link.classList.remove('active');
        });

        if (tabId === 'data-user') {
            if (viewRingkasan) viewRingkasan.style.display = 'none';
            if (viewDataUser) viewDataUser.style.display = 'block';
            if (bcTitle) bcTitle.textContent = 'Data User';
        } else if (tabId === 'ringkasan') {
            if (viewRingkasan) viewRingkasan.style.display = 'block';
            if (viewDataUser) viewDataUser.style.display = 'none';
            if (bcTitle) bcTitle.textContent = 'Ringkasan';
        } else {
            alert(`Menu ${tabId.charAt(0).toUpperCase() + tabId.slice(1)} akan segera hadir.`);
        }
    }

    navLinks.forEach(link => {
        link.onclick = (e) => {
            e.preventDefault();
            switchAdminTab(link.dataset.tab);
        };
    });

    const lihatSemuaBtn = document.getElementById('adminLinkLihatSemuaUser');
    if (lihatSemuaBtn) {
        lihatSemuaBtn.onclick = (e) => {
            e.preventDefault();
            switchAdminTab('data-user');
        };
    }

    let allUsers = [];

    async function loadAdminData() {
        try {
            const res = await fetch(getApiUrl('admin_users.php'));
            const data = await res.json();
            if (!data.success) throw new Error(data.message || 'Gagal');

            allUsers = data.users || [];

            if (data.stats) {
                const setEl = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
                setEl('valTotalUsers', Number(data.stats.total_users).toLocaleString('id-ID'));
                setEl('valActiveUsers', Number(data.stats.active_users).toLocaleString('id-ID'));
                setEl('valTotalKuesioner', Number(data.stats.total_kuesioner).toLocaleString('id-ID'));
                setEl('valRisikoTinggi', Number(data.stats.risiko_tinggi).toLocaleString('id-ID'));
            }

            renderDashboardTable(allUsers);
            renderFullUserTable(allUsers);
        } catch (e) {
            console.log('Admin data offline/demo.');
        }
    }

    function renderDashboardTable(users) {
        const tbody = document.getElementById('adminUserTableBody');
        if (!tbody) return;
        const filtered = users.filter(u => u.role !== 'admin').slice(0, 4);
        const displayList = filtered.length >= 4 ? filtered : users.slice(0, 4);

        if (!displayList.length) {
            tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;padding:24px;color:#9CA3AF">Belum ada pengguna.</td></tr>`;
            return;
        }

        tbody.innerHTML = displayList.map(u => {
            const riskRaw = (u.tingkat_risiko || 'rendah').toLowerCase();
            let riskClass = 'rendah', riskLabel = 'Rendah';
            if (riskRaw.includes('tinggi') || riskRaw.includes('terdiagnosa')) { riskClass = 'tinggi'; riskLabel = 'Tinggi'; }
            else if (riskRaw.includes('sedang')) { riskClass = 'sedang'; riskLabel = 'Sedang'; }
            const lastQuiz = u.kuesioner_terakhir_formatted || '02 Okt 2026';

            return `
            <tr>
                <td>
                    <div class="user-cell-name">${esc(u.nama)}</div>
                    <div class="user-cell-email">${esc(u.email)}</div>
                </td>
                <td><span class="risk-badge ${riskClass}">${riskLabel}</span></td>
                <td style="color:#6B7280">${lastQuiz}</td>
                <td>
                    <div class="status-cell">
                        <span class="status-dot"></span>
                        <span>Aktif</span>
                    </div>
                </td>
            </tr>`;
        }).join('');
    }

    function renderFullUserTable(users) {
        const tbody = document.getElementById('fullUserTableBody');
        if (!tbody) return;

        if (!users.length) {
            tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;padding:32px;color:#9CA3AF">Tidak ada data pengguna.</td></tr>`;
            return;
        }

        tbody.innerHTML = users.map(u => {
            const roleBadge = u.role === 'admin'
                ? `<span class="badge-role-admin">Admin</span>`
                : `<span class="badge-role-user">User</span>`;

            return `
            <tr>
                <td><b>${esc(u.nama)}</b></td>
                <td>${esc(u.email)}</td>
                <td>${roleBadge}</td>
                <td>${esc(u.custom_email || '-')}</td>
            </tr>`;
        }).join('');
    }

    function esc(str) {
        return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    loadAdminData();
}

document.addEventListener('DOMContentLoaded', () => {
    if (document.body.dataset.page === 'beranda' && window.HS) initBeranda();
});
