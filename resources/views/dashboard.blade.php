<!DOCTYPE html>
<html lang="id">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Beranda - HeartSync</title>
    <link rel="icon" href="{{ asset('assets/hs/logo.png') }}">
    <link rel="stylesheet" href="{{ asset('css/hs-common.css') }}">
    <link rel="stylesheet" href="{{ asset('css/dashboard.css') }}">
    <script src="{{ asset('js/hs-guard.js') }}"></script>
    <link rel="stylesheet" href="{{ asset('css/hs-loader.css') }}">
</head>

<body data-page="beranda">
    <script src="{{ asset('js/hs-loader.js') }}"></script>

    <header class="header" id="site-header"></header>

    <main class="container main">
        <section class="hero" id="hero"></section>

        <section class="section">
            <div class="section__head">
                <div>
                    <h2 class="section__title"><span class="icon-box icon-box--sm"
                            data-icon="searchHealth"></span>Ringkasan Kesehatan</h2>
                    <p class="section__sub">Pantau indikator kesehatanmu dalam satu tempat</p>
                </div>
            </div>
            <div class="grid grid--4">
                <article class="card stat">
                    <div class="stat__top">
                        <h3 class="stat__label">Detak Jantung</h3>
                        <span class="icon-box icon-box--md icon--heartLine" data-icon="heartLine"></span>
                    </div>
                    <p class="stat__value" data-vital="hr">79 Bpm</p>
                    <div class="stat__meta">
                        <span class="badge" data-vital-badge>Normal</span>
                        <p class="stat__time" data-vital-time>Terakhir di perbarui 21 okt 2026, 08:30</p>
                    </div>
                </article>
                <article class="card stat">
                    <div class="stat__top">
                        <h3 class="stat__label">Tekanan Darah</h3>
                        <span class="icon-box icon-box--md icon--dropMinus" data-icon="dropMinus"></span>
                    </div>
                    <p class="stat__value" data-vital="bp">110/70 mmHg</p>
                    <div class="stat__meta">
                        <span class="badge" data-vital-badge>Normal</span>
                        <p class="stat__time" data-vital-time>Terakhir di perbarui 21 okt 2026, 08:30</p>
                    </div>
                </article>
                <article class="card stat">
                    <div class="stat__top">
                        <h3 class="stat__label">Gula Darah</h3>
                        <span class="icon-box icon-box--md icon--syringe" data-icon="syringe"></span>
                    </div>
                    <p class="stat__value" data-vital="gl">98 mg/dl</p>
                    <div class="stat__meta">
                        <span class="badge" data-vital-badge>Normal</span>
                        <p class="stat__time" data-vital-time>Terakhir di perbarui 21 okt 2026, 08:30</p>
                    </div>
                </article>
                <article class="card stat">
                    <div class="stat__top">
                        <h3 class="stat__label">Berat Badan</h3>
                        <span class="icon-box icon-box--md icon--scaleLine" data-icon="scaleLine"></span>
                    </div>
                    <p class="stat__value" data-vital="wt">52 kg</p>
                    <div class="stat__meta">
                        <span class="badge" data-vital-badge>Normal</span>
                        <p class="stat__time" data-vital-time>Terakhir di perbarui 21 okt 2026, 08:30</p>
                    </div>
                </article>
            </div>
        </section>

        <section class="section">
            <div class="section__head">
                <div>
                    <h2 class="section__title"><span class="icon-box icon-box--sm" data-icon="chartLine"></span>Rekap
                        Data Kesehatan</h2>
                    <p class="section__sub">Lihat perkembangan kesehatanmu dari waktu ke waktu</p>
                </div>
            </div>
            <div class="grid recap">
                <article class="card condition">
                    <h3>Kondisi Kamu</h3>
                    <p class="condition__sub">Berdasarkan hasil klasifikasi terakhir</p>
                    <div class="condition__risk">
                        <span class="condition__icon" data-icon="heartLine"></span>
                        <p><small>Resiko Jantung</small><strong data-risk-label>Sedang</strong></p>
                    </div>
                    <p class="condition__update">Update Terakhir<br><span data-last-update>21 okt 2026, 08:30</span></p>
                    <a class="btn btn--outline btn--block" href="{{ url('/quiz') }}">Cek kembali</a>
                </article>

                <article class="card heart">
                    <div class="heart__head">
                        <h3><span class="icon-box icon-box--md" data-icon="heartLine"></span><span>Detak Jantung
                                <em>(bpm)</em></span></h3>
                        <label class="select-wrap">
                            <select class="select" id="period" aria-label="Periode grafik">
                                <option value="mingguan">Minggu ini</option>
                                <option value="bulanan">Bulan ini</option>
                                <option value="tahunan">Tahun ini</option>
                            </select>
                            <span class="select-wrap__icon" data-icon="chevron"></span>
                        </label>
                    </div>
                    <div class="chart heart__chart" id="heart-chart" data-label="Grafik detak jantung"
                        data-x-start="24"></div>
                </article>

                <article class="card average">
                    <h3><span class="icon-box icon-box--md" data-icon="chartLine"></span>Rata - Rata</h3>
                    <ul>
                        <li><span class="icon-box icon-box--xs icon--heartLine" data-icon="heartLine"></span>Detak
                            Jantung<strong data-avg="hr">76 bpm</strong></li>
                        <li><span class="icon-box icon-box--xs icon--dropMinus" data-icon="dropMinus"></span>Tekanan
                            Darah<strong data-avg="bp">112/72 mmHg</strong></li>
                        <li><span class="icon-box icon-box--xs icon--syringe" data-icon="syringe"></span>Gula
                            Darah<strong data-avg="gl">100 mg/dl</strong></li>
                        <li><span class="icon-box icon-box--xs icon--scaleLine" data-icon="scaleLine"></span>Berat
                            Badan<strong data-avg="wt">52 kg</strong></li>
                    </ul>
                </article>
            </div>
        </section>

        <section class="section">
            <div class="section__head">
                <div>
                    <h2 class="section__title"><span class="icon-box icon-box--sm" data-icon="bulb"></span>Rekomendasi
                        Untukmu</h2>
                    <p class="section__sub">Pilihlah makanan, olahraga, dan waktu tidur yang sesuai dengan kebutuhanmu
                    </p>
                </div>
            </div>
            <div class="grid recommend">
                <article class="card tip">
                    <img src="{{ asset('assets/hs/makan-siang.jpg') }}" width="254" height="108"
                        alt="Ikan tuna panggang, telur rebus, dan salad">
                    <div class="tip__head">
                        <h3>Makan Siang</h3>
                        <span class="tag">Makanan</span>
                    </div>
                    <ul class="tip__list">
                        <li>Ikan Tuna</li>
                        <li>Timun</li>
                        <li>Telur</li>
                        <li>Selada</li>
                    </ul>
                    <p class="tip__total">Total 920 Kalori</p>
                    <a class="btn btn--outline btn--block" href="{{ url('/rekomendasi') }}#makanan">Lihat selengkapnya</a>
                </article>

                <article class="card tip">
                    <img src="{{ asset('assets/hs/jalan-kaki.jpg') }}" width="254" height="108" alt="Perempuan berjalan kaki di taman">
                    <div class="tip__head">
                        <h3>Jalan kaki</h3>
                        <span class="tag">Olahraga</span>
                    </div>
                    <p class="tip__text">Minimal 1.000 langkah per hari sebagai target awal bagi pemula, sesuaikan
                        kondisi tubuhmu.</p>
                    <a class="btn btn--outline btn--block" href="{{ url('/rekomendasi') }}#olahraga">Lihat selengkapnya</a>
                </article>

                <article class="sleep">
                    <svg class="sleep__geo" viewBox="0 0 72 72" fill="none" aria-hidden="true">
                        <circle cx="48" cy="24" r="20" stroke="rgba(255,255,255,0.16)" stroke-width="1"
                            stroke-dasharray="3 3" />
                        <circle cx="48" cy="24" r="12" stroke="rgba(233,55,61,0.45)" stroke-width="1" />
                        <path d="M22 24h10M48 4v6" stroke="rgba(255,255,255,0.22)" stroke-width="1" />
                    </svg>
                    <div class="sleep__head">
                        <span class="sleep__icon" data-icon="moon"></span>
                        <div>
                            <h3>Kualitas &amp; Waktu Tidur</h3>
                            <p>Rekomendasi: 7-8 jam/hari</p>
                        </div>
                    </div>
                    <div class="sleep__panel">
                        <p class="sleep__label">SLEEP TIMER &amp; STOPWATCH</p>
                        <p class="sleep__time" id="timer" role="timer">00 : 00 : 00</p>
                        <div class="sleep__actions">
                            <button class="pill pill--start" id="timer-start" type="button"><span
                                    data-icon="play"></span><span>Mulai Tidur</span></button>
                            <button class="pill pill--reset" id="timer-reset" type="button"><span
                                    data-icon="reload"></span><span>Reset</span></button>
                        </div>
                    </div>
                    <div class="sleep__foot">
                        <p class="sleep__quality"><span>Kualitas Tidur Semalam</span><span>94% (Sangat Baik)</span></p>
                        <div class="sleep__meter" aria-hidden="true"><i></i></div>
                    </div>
                </article>
            </div>
        </section>
    </main>

    <footer class="footer" id="site-footer"></footer>

    <script src="{{ asset('js/global.js') }}"></script>
    <script src="{{ asset('js/hs-icons.js') }}"></script>
    <script src="{{ asset('js/hs-chart.js') }}"></script>
    <script src="{{ asset('js/hs-common.js') }}"></script>
    <script src="{{ asset('js/dashboard.js') }}"></script>
</body>

</html>