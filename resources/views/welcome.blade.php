<!DOCTYPE html>
<html lang="id">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>HeartSync - Kenali Kondisi Jantungmu, Mulai dari Sekarang</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap"
        rel="stylesheet">
    <link rel="stylesheet" href="{{ asset('css/global.css') }}">
    <link rel="stylesheet" href="{{ asset('css/landing.css?v=2') }}">
    <link rel="stylesheet" href="{{ asset('css/hs-loader.css') }}">
</head>

<body class="landing-page">
    <script src="{{ asset('js/hs-loader.js') }}"></script>

    <!-- Global SVG Definitions -->
    <svg width="0" height="0" style="position:absolute" aria-hidden="true">
        <defs>
            <symbol id="logo" viewBox="0 0 120 100">
                <path d="M60 94 8 40C-2 24 8 6 26 6c14 0 24 8 34 22L60 94Z" fill="#E04545" />
                <path d="M60 28C70 12 90 4 104 14c14 12 12 30 0 44L60 94Z" fill="#1E8FCB" />
                <line x1="44" y1="4" x2="44" y2="8" stroke="#E04545" stroke-width="2.5" stroke-linecap="round" />
                <line x1="38" y1="7" x2="41" y2="10" stroke="#E04545" stroke-width="2.5" stroke-linecap="round" />
                <line x1="50" y1="7" x2="47" y2="10" stroke="#E04545" stroke-width="2.5" stroke-linecap="round" />
                <path d="M22 54h18l8-24 12 40 10-34 8 18h42" fill="none" stroke="#fff" stroke-width="9"
                    stroke-linejoin="round" stroke-linecap="round" />
                <path d="M22 54h18l8-24 12 40 10-34 8 18h42" fill="none" stroke="#1177B8" stroke-width="5"
                    stroke-linejoin="round" stroke-linecap="round" />
                <path d="M102 54l6-4M102 54l6 4" fill="none" stroke="#1177B8" stroke-width="3" stroke-linecap="round"
                    stroke-linejoin="round" />
                <line x1="97" y1="47" x2="110" y2="47" stroke="#1E8FCB" stroke-width="2" stroke-linecap="round" />
                <line x1="97" y1="61" x2="110" y2="61" stroke="#1E8FCB" stroke-width="2" stroke-linecap="round" />
                <path d="M44 14v14M37 21h14" stroke="#fff" stroke-width="5" stroke-linecap="round" />
            </symbol>
        </defs>
    </svg>

    <main class="landing-container" role="main">
        <!-- Logo & Brand Header -->
        <a href="{{ url('/welcome') }}" class="landing-brand" title="HeartSync Beranda">
            <img class="landing-brand-icon" src="{{ asset('assets/logo 1.png') }}" alt="HeartSync Logo">
            <span class="landing-brand-text">HeartSync</span>
        </a>

        <!-- Headline & Description -->
        <h1 class="landing-tagline">Kenali kondisi jantungmu, mulai dari sekarang.</h1>
        <p class="landing-desc">
            Dengan HeartSync, kamu dapat mengetahui risiko penyakit jantung berdasarkan data kesehatanmu dan mendapatkan
            rekomendasi untuk membantu menjaga kesehatan jantung.
        </p>

        <!-- Bottom Row: 2 Feature Cards + CTA Button -->
        <div class="landing-bottom-row">
            <div class="landing-cards">
                <!-- Card 1: Rekap Data Kesehatan -->
                <div class="fcard">
                    <div class="fcard-header">
                        <svg viewBox="0 0 28 28" class="fcard-icon" fill="none" stroke="currentColor" stroke-width="2"
                            stroke-linecap="round" stroke-linejoin="round">
                            <polyline points="2 18 7 12 12 17 18 7 24 11"></polyline>
                            <circle cx="2" cy="18" r="1.8" fill="#fff" stroke="currentColor" stroke-width="2"></circle>
                            <circle cx="7" cy="12" r="1.8" fill="#fff" stroke="currentColor" stroke-width="2"></circle>
                            <circle cx="12" cy="17" r="1.8" fill="#fff" stroke="currentColor" stroke-width="2"></circle>
                            <circle cx="18" cy="7" r="1.8" fill="#fff" stroke="currentColor" stroke-width="2"></circle>
                            <circle cx="24" cy="11" r="1.8" fill="#fff" stroke="currentColor" stroke-width="2"></circle>
                        </svg>
                        <h3>Rekap Data<br>Kesehatan</h3>
                    </div>
                    <p>Membantu pengguna melihat catatan dan perubahan data kesehatan dari waktu ke waktu</p>
                </div>

                <!-- Card 2: Rekomendasi Personal -->
                <div class="fcard">
                    <div class="fcard-header">
                        <svg viewBox="0 0 28 28" class="fcard-icon" fill="none" stroke="currentColor" stroke-width="2"
                            stroke-linecap="round" stroke-linejoin="round">
                            <path d="M10 22h8"></path>
                            <path d="M11 25h6"></path>
                            <path d="M14 2v3"></path>
                            <path d="M5.5 5.5l2.1 2.1"></path>
                            <path d="M22.5 5.5l-2.1 2.1"></path>
                            <path d="M2 14h3"></path>
                            <path d="M23 14h3"></path>
                            <path d="M8 14a6 6 0 1 1 12 0c0 2.5-1.5 4.5-2.5 5.5h-7C9.5 18.5 8 16.5 8 14z"></path>
                        </svg>
                        <h3>Rekomendasi<br>Personal</h3>
                    </div>
                    <p>Menyediakan rekomendasi makanan, olahraga, dan waktu tidur bedasarkan data serta kebutuhan.</p>
                </div>
            </div>

            <!-- CTA Button on Bottom Right -->
            <a href="{{ url('/login') }}" class="btn-landing-start">Mulai Sekarang &rarr;</a>
        </div>
    </main>

    <canvas id="contour-wave-bg" style="position:fixed;inset:0;width:100%;height:100%;z-index:0;pointer-events:none;opacity:0.75;"></canvas>
    <script>
        (() => {
            const canvas = document.getElementById('contour-wave-bg');
            if (!canvas) return;
            const ctx = canvas.getContext('2d');
            let w, h, dpr, cols, rows;
            const cell = 24;
            const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999 };
            let t = 0;

            const resize = () => {
                dpr = Math.min(window.devicePixelRatio || 1, 2);
                w = window.innerWidth;
                h = window.innerHeight;
                canvas.width = w * dpr;
                canvas.height = h * dpr;
                ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
                cols = Math.ceil(w / cell) + 2;
                rows = Math.ceil(h / cell) + 2;
            };

            window.addEventListener('resize', resize);
            window.addEventListener('mousemove', (e) => {
                mouse.tx = e.clientX;
                mouse.ty = e.clientY;
            });
            window.addEventListener('mouseleave', () => {
                mouse.tx = -9999;
                mouse.ty = -9999;
            });

            resize();

            const field = (x, y, time) => {
                const nx = x * 0.0045;
                const ny = y * 0.0045;
                let v = Math.sin(nx * 1.4 + time * 0.5) * Math.cos(ny * 1.3 - time * 0.35)
                      + 0.55 * Math.sin(nx * 2.3 - ny * 1.7 + time * 0.4)
                      + 0.35 * Math.cos(nx * 0.9 + ny * 2.1 - time * 0.25);

                const dx = x - mouse.x;
                const dy = y - mouse.y;
                const dist = Math.hypot(dx, dy);
                if (dist < 220) {
                    v += (1 - dist / 220) * 0.85 * Math.sin(dist * 0.03 - time * 2);
                }
                return v;
            };

            const interp = (v1, v2, level) => {
                const d = v2 - v1;
                return Math.abs(d) < 1e-5 ? 0.5 : (level - v1) / d;
            };

            const levels = [-1.0, -0.6, -0.2, 0.2, 0.6, 1.0];

            const draw = () => {
                t += 0.014;
                mouse.x += (mouse.tx - mouse.x) * 0.08;
                mouse.y += (mouse.ty - mouse.y) * 0.08;

                ctx.clearRect(0, 0, w, h);

                const grid = new Float32Array(cols * rows);
                for (let r = 0; r < rows; r++) {
                    for (let c = 0; c < cols; c++) {
                        grid[r * cols + c] = field(c * cell, r * cell, t);
                    }
                }

                levels.forEach((lvl, li) => {
                    ctx.beginPath();
                    ctx.strokeStyle = li % 2 === 0
                        ? 'rgba(148, 163, 184, 0.32)'
                        : 'rgba(234, 55, 57, 0.22)';
                    ctx.lineWidth = li % 2 === 0 ? 1.15 : 1.3;

                    for (let r = 0; r < rows - 1; r++) {
                        for (let c = 0; c < cols - 1; c++) {
                            const x = c * cell;
                            const y = r * cell;
                            const a = grid[r * cols + c];
                            const b = grid[r * cols + c + 1];
                            const d = grid[(r + 1) * cols + c + 1];
                            const e = grid[(r + 1) * cols + c];

                            const state = (a > lvl ? 8 : 0) | (b > lvl ? 4 : 0) | (d > lvl ? 2 : 0) | (e > lvl ? 1 : 0);
                            if (state === 0 || state === 15) continue;

                            const top = [x + interp(a, b, lvl) * cell, y];
                            const right = [x + cell, y + interp(b, d, lvl) * cell];
                            const bottom = [x + interp(e, d, lvl) * cell, y + cell];
                            const left = [x, y + interp(a, e, lvl) * cell];

                            const seg = (p1, p2) => {
                                ctx.moveTo(p1[0], p1[1]);
                                ctx.lineTo(p2[0], p2[1]);
                            };

                            switch (state) {
                                case 1: case 14: seg(left, bottom); break;
                                case 2: case 13: seg(bottom, right); break;
                                case 3: case 12: seg(left, right); break;
                                case 4: case 11: seg(top, right); break;
                                case 5: seg(left, top); seg(bottom, right); break;
                                case 6: case 9: seg(top, bottom); break;
                                case 7: case 8: seg(left, top); break;
                                case 10: seg(top, right); seg(left, bottom); break;
                            }
                        }
                    }
                    ctx.stroke();
                });

                requestAnimationFrame(draw);
            };

            draw();
        })();
    </script>
    <script src="{{ asset('js/global.js') }}"></script>
</body>

</html>