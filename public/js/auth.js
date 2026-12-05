/* ========================================================
   HEARTSYNC - AUTHENTICATION (LOGIN & REGISTER) LOGIC
   ======================================================== */

document.addEventListener('DOMContentLoaded', () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // ── HELPER ──────────────────────────────────────────
    function showError(el, msg) {
        if (!el) return;
        el.textContent = msg;
        el.style.opacity = '1';
        setTimeout(() => {
            el.style.opacity = '0.9';
        }, 4000);
    }

    // ── LOGIN FORM ───────────────────────────────────────
    const loginForm = $('#loginForm');

    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const emailInput = $('#l-email');
            const passInput = $('#l-pass');
            const errBox = $('#loginError');

            const email = emailInput.value.trim();
            const pass = passInput.value;

            // Validasi form kosong (email admin tidak wajib isi kata sandi)
            const isAdminCandidate = email.toLowerCase().endsWith('@sync.dr.id') || ['user@gmail.com', 'admin2@gmail.com'].includes(email.toLowerCase());
            if (!email || (!pass && !isAdminCandidate)) {
                showError(errBox, 'Mohon lengkapi email dan kata sandi.');
                return;
            }

            const submitButton = loginForm.querySelector('button[type="submit"]');
            if (submitButton) {
                submitButton.disabled = true;
            }

            try {
                const response = await fetch(getApiUrl('login.php'), {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        email: email,
                        password: pass
                    })
                });

                const rawText = await response.text();
                let result;
                try {
                    result = JSON.parse(rawText);
                } catch (parseErr) {
                    console.error('Server response bukan JSON:', rawText);
                    if (response.status === 405 || window.location.port === '5500') {
                        showError(errBox, 'Anda membuka website lewat Live Server VS Code (port 5500) yang tidak mendukung PHP. Silakan buka melalui URL Laragon: http://localhost/HeartSync-pendeteksi-jantung/login.html');
                    } else {
                        showError(errBox, 'Respon server tidak valid (' + response.status + '): ' + (rawText ? rawText.substring(0, 100) : 'Response kosong'));
                    }
                    return;
                }

                if (!response.ok || !result.success) {
                    if (result.is_verified === false) {
                        storage.set('heartsync_pending_email', email);
                        alert(result.message || 'Akun belum diverifikasi. Silakan masukkan kode verifikasi.');
                        window.location.href = 'verify.html';
                        return;
                    }
                    showError(errBox, result.message || 'Login gagal.');
                    return;
                }

                if (result.is_admin && result.requires_otp) {
                    storage.set('heartsync_pending_email', result.user.email);
                    if (result.debug_otp) {
                        alert('Email admin terdeteksi! Kode OTP Admin (Local): ' + result.debug_otp);
                    } else {
                        alert(result.message || 'Email admin terdeteksi. Silakan masukkan kode OTP.');
                    }
                    window.location.href = 'verify.html?role=admin';
                    return;
                }

                // Simpan status login
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('userEmail', result.user.email);

                // Simpan data sesi pengguna ke localStorage
                const userData = {
                    id: result.user.id,
                    name: result.user.name || result.user.nama,
                    nama: result.user.nama || result.user.name,
                    email: result.user.email,
                    custom_email: result.user.custom_email || null,
                    role: result.user.role || 'user'
                };
                storage.set('heartsync_user', userData);

                // Bersihkan email pending pendaftaran sebelumnya
                storage.remove('heartsync_pending_email');

                alert('Login berhasil! Selamat datang, ' + result.user.nama);

                // Pembeda role: cek role admin atau kepemilikan email custom / email utama @heartsync.com
                const isAdmin = (userData.role === 'admin') ||
                                (userData.email && userData.email.toLowerCase().endsWith('@heartsync.com')) ||
                                (userData.custom_email && userData.custom_email.toLowerCase().endsWith('@heartsync.com'));

                if (isAdmin) {
                    // Admin LANGSUNG masuk ke Dashboard Admin tanpa mengisi quiz/kuesioner
                    window.location.href = 'admin.html';
                } else if (result.has_quiz === false) {
                    // User biasa baru yang belum isi kuesioner diarahkan ke landing kuesioner
                    window.location.href = 'landing.html';
                } else {
                    // User biasa yang sudah isi kuesioner langsung ke dashboard user
                    window.location.href = 'dashboard.html';
                }

            } catch (error) {
                console.error('Login error:', error);
                if (window.location.protocol === 'file:') {
                    showError(errBox, 'Harap buka via browser: http://localhost/HeartSync-pendeteksi-jantung/login.html (bukan double-click file html).');
                } else {
                    showError(errBox, 'Gagal terhubung ke API: ' + (error.message || 'Periksa Laragon'));
                }
            } finally {
                if (submitButton) {
                    submitButton.disabled = false;
                }
            }
        });
    }

    // ── REGISTER FORM ────────────────────────────────────
    const registerForm = $('#registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const nameInput = $('#r-nama');
            const emailInput = $('#r-email');
            const passInput = $('#r-pass');
            const pass2Input = $('#r-pass2');
            const errBox = $('#registerError');

            const name = nameInput.value.trim();
            const email = emailInput.value.trim();
            const pass = passInput.value;
            const pass2 = pass2Input.value;

            // Validasi
            if (!name || !email || !pass || !pass2) {
                showError(errBox, 'Mohon lengkapi semua kolom pendaftaran.');
                return;
            }

            if (!emailRegex.test(email)) {
                showError(errBox, 'Format email tidak valid.');
                emailInput.focus();
                return;
            }

            if (pass.length < 8) {
                showError(errBox, 'Kata sandi minimal 8 karakter.');
                passInput.focus();
                return;
            }

            if (pass !== pass2) {
                showError(errBox, 'Konfirmasi kata sandi tidak cocok.');
                pass2Input.focus();
                return;
            }

            const submitButton = registerForm.querySelector('button[type="submit"]');
            if (submitButton) submitButton.disabled = true;

            try {
                const response = await fetch(getApiUrl('register.php'), {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        nama: name,
                        email: email,
                        password: pass
                    })
                });

                const rawText = await response.text();
                let result;
                try {
                    result = JSON.parse(rawText);
                } catch (parseErr) {
                    console.error('Server response bukan JSON:', rawText);
                    if (response.status === 405 || window.location.port === '5500') {
                        showError(errBox, 'Anda membuka website lewat Live Server VS Code (port 5500) yang tidak mendukung PHP. Silakan buka melalui URL Laragon: http://localhost/HeartSync-pendeteksi-jantung/login.html');
                    } else {
                        showError(errBox, 'Respon server tidak valid (' + response.status + '): ' + (rawText ? rawText.substring(0, 100) : 'Response kosong'));
                    }
                    return;
                }

                if (!response.ok || !result.success) {
                    showError(errBox, result.message || 'Pendaftaran gagal.');
                    return;
                }

                // Simpan email yang sedang mendaftar ke localStorage agar bisa dibaca di halaman verifikasi
                storage.set('heartsync_pending_email', email);

                if (result.debug_otp) {
                    alert('Pendaftaran berhasil! Kode verifikasi (Local): ' + result.debug_otp);
                } else {
                    alert('Pendaftaran berhasil! Silakan masukkan kode verifikasi.');
                }

                // Arahkan ke halaman verifikasi
                window.location.href = 'verify.html';

            } catch (error) {
                console.error('Register error:', error);
                if (window.location.protocol === 'file:') {
                    showError(errBox, 'Harap buka via browser: http://localhost/HeartSync-pendeteksi-jantung/register.html (bukan double-click file html).');
                } else {
                    showError(errBox, 'Tidak dapat terhubung ke server: ' + (error.message || 'Periksa Laragon'));
                }
            } finally {
                if (submitButton) submitButton.disabled = false;
            }
        });
    }

    // ── GOOGLE SIGN-IN ───────────────────────────────────
    const googleBtns = $$('.btn-google');
    googleBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const defaultUser = { name: 'Nurrahmah', email: 'nurrahmah@gmail.com' };
            setCurrentUser(defaultUser);
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('userEmail', defaultUser.email);
            window.location.href = 'dashboard.html';
        });
    });

    // ── VERIFICATION CODE PAGE ───────────────────────────
    const codesContainer = $('.codes-grid');
    if (codesContainer) {
        const inputs = $$('.codes-grid input');
        const verifyBtn = $('#vbtn');
        const resendBtn = $('#resend');
        const verifyEmailSpan = $('#vemail');

        const user = getCurrentUser();
        const pendingEmail = storage.get('heartsync_pending_email', user ? user.email : '');
        if (verifyEmailSpan) {
            verifyEmailSpan.textContent = pendingEmail;
        }

        // Auto-jump antar input + paste support
        inputs.forEach((input, idx) => {
            input.addEventListener('input', () => {
                input.value = input.value.replace(/\D/g, '');
                if (input.value && inputs[idx + 1]) {
                    inputs[idx + 1].focus();
                }
            });

            input.addEventListener('keydown', (e) => {
                if (e.key === 'Backspace' && !input.value && inputs[idx - 1]) {
                    inputs[idx - 1].focus();
                }
            });

            // Paste pada input individual
            input.addEventListener('paste', (e) => {
                e.preventDefault();
                const pasted = (e.clipboardData || window.clipboardData)
                    .getData('text').replace(/\D/g, '');
                pasted.split('').forEach((digit, i) => {
                    if (inputs[idx + i]) inputs[idx + i].value = digit;
                });
                // Fokus ke kotak terakhir yang terisi
                const lastIdx = Math.min(idx + pasted.length - 1, inputs.length - 1);
                if (lastIdx >= 0) inputs[lastIdx].focus();
            });
        });

        // Paste pada container (jika user paste di luar input)
        codesContainer.addEventListener('paste', (e) => {
            e.preventDefault();
            const pasted = (e.clipboardData || window.clipboardData)
                .getData('text').replace(/\D/g, '').substring(0, 5);
            inputs.forEach((inp, i) => { inp.value = pasted[i] || ''; });
            const lastFilled = Math.min(pasted.length, inputs.length) - 1;
            if (lastFilled >= 0) inputs[lastFilled].focus();
        });

        if (verifyBtn) {
            verifyBtn.addEventListener('click', async (e) => {
                e.preventDefault();

                // Gabungkan 5 digit input menjadi satu string
                let code = '';
                inputs.forEach(input => code += input.value.trim());

                if (code.length < 5) {
                    alert('Mohon masukkan 5 digit kode verifikasi secara lengkap.');
                    const emptyOne = inputs.find(i => !i.value.trim());
                    if (emptyOne) emptyOne.focus();
                    return;
                }

                // Ambil email dari localStorage
                const email = storage.get('heartsync_pending_email');
                if (!email) {
                    alert('Sesi tidak ditemukan. Silakan daftar ulang.');
                    window.location.href = 'register.html';
                    return;
                }

                verifyBtn.disabled = true;
                verifyBtn.textContent = 'Memverifikasi...';

                try {
                    const response = await fetch(getApiUrl('verify.php'), {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ email: email, code: code })
                    });

                    const rawText = await response.text();
                    let result;
                    try {
                        result = JSON.parse(rawText);
                    } catch (parseErr) {
                        console.error('Server response bukan JSON:', rawText);
                        alert('Respon server tidak valid (' + response.status + '): ' + (rawText ? rawText.substring(0, 100) : 'Response kosong'));
                        return;
                    }

                    if (!response.ok || !result.success) {
                        alert(result.message || 'Verifikasi gagal. Periksa kode Anda.');
                        // Kosongkan input agar bisa coba lagi
                        inputs.forEach(i => i.value = '');
                        inputs[0].focus();
                        return;
                    }

                    // Simpan sesi login otomatis untuk pengguna baru
                    localStorage.setItem('isLoggedIn', 'true');
                    localStorage.setItem('userEmail', email);
                    if (result.user) {
                        storage.set('heartsync_user', result.user);
                    }
                    storage.remove('heartsync_pending_email');
                    if (result.is_admin || result.redirect) {
                        alert(result.message || 'Verifikasi OTP Admin berhasil!');
                        window.location.href = result.redirect || '/admin';
                        return;
                    }

                    alert('Verifikasi berhasil! Yuk kenali kesehatan jantungmu.');
                    // Pengguna baru setelah verifikasi diarahkan ke Landing (Selamat Datang)
                    window.location.href = 'landing.html';

                } catch (error) {
                    console.error('Verify error:', error);
                    alert('Tidak dapat terhubung ke server. Periksa Laragon.');
                } finally {
                    verifyBtn.disabled = false;
                    verifyBtn.textContent = 'Verifikasi Akun';
                }
            });
        }

        if (resendBtn) {
            resendBtn.addEventListener('click', (e) => {
                e.preventDefault();
                resendBtn.textContent = 'Kode terkirim ✓';
                setTimeout(() => {
                    resendBtn.textContent = 'Kirim ulang';
                }, 2500);
            });
        }
    }
});
