<!DOCTYPE html>
<html lang="id">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Kesehatan - HeartSync</title>
    <link rel="icon" href="{{ asset('assets/hs/logo.png') }}">
    <link rel="stylesheet" href="{{ asset('css/hs-common.css') }}">
    <link rel="stylesheet" href="{{ asset('css/kesehatan.css') }}">
    <script src="{{ asset('js/hs-guard.js') }}"></script>
    <link rel="stylesheet" href="{{ asset('css/hs-loader.css') }}">
</head>

<body data-page="kesehatan">
    <script src="{{ asset('js/hs-loader.js') }}"></script>

    <header class="header" id="site-header"></header>

    <main class="container main">
        <section class="hero" id="hero"></section>

        <section class="section">
            <div class="section__head">
                <div>
                    <h2 class="section__title"><span class="icon-box icon-box--sm" data-icon="hospital"></span>Status
                        dan Diagnosis Kesehatan</h2>
                    <p class="section__sub">Evaluasi komprehensif indikator vital, skor risiko, dan tren kebugaran</p>
                </div>
            </div>
            <div class="diagnosis">
                <article class="card risk">
                    <div class="risk__panel">
                        <div class="ring">
                            <svg viewBox="0 0 200 200" aria-hidden="true">
                                <circle class="ring__track" cx="100" cy="100" r="94" />
                                <circle class="ring__value" id="risk-ring" cx="100" cy="100" r="94" pathLength="100"
                                    stroke-dasharray="40 100" transform="rotate(-90 100 100)" />
                            </svg>
                            <p><span>Tingkat Resiko</span><strong data-risk-label>Sedang</strong><small
                                    data-risk-pct>40% Resiko</small></p>
                        </div>
                        <p class="risk__note">Berdasarkan algoritma klasifikasi faktor klinis HeartSync</p>
                    </div>
                    <p class="risk__update">Update : Hari Ini</p>
                    <p class="risk__advice"><span data-icon="clock"></span>Jaga durasi tidur 7-8 jam perhari &amp;
                        lakukan pola hidup sehat</p>
                    <a class="btn btn--primary btn--block risk__btn" href="{{ url('/rekomendasi') }}">Lihat Rekomendasi</a>
                </article>
                <article class="card vital">
                    <h3><span class="icon-box icon-box--lg icon--heartLine" data-icon="heartLine"></span>Detak Jantung
                    </h3>
                    <p class="vital__value" data-vital="hr">79 Bpm</p>
                    <span class="badge" data-vital-badge>Normal</span>
                    <p class="vital__time" data-vital-time>Terakhir di perbarui 21 okt 2026, 08:30</p>
                </article>
                <article class="card vital">
                    <h3><span class="icon-box icon-box--lg icon--dropMinus" data-icon="dropMinus"></span>Tekanan Darah
                    </h3>
                    <p class="vital__value" data-vital="bp">110/70 mmHg</p>
                    <span class="badge" data-vital-badge>Normal</span>
                    <p class="vital__time" data-vital-time>Terakhir di perbarui 21 okt 2026, 08:30</p>
                </article>
                <article class="card vital">
                    <h3><span class="icon-box icon-box--lg icon--syringe" data-icon="syringe"></span>Gula Darah</h3>
                    <p class="vital__value" data-vital="gl">98 mg/dl</p>
                    <span class="badge" data-vital-badge>Normal</span>
                    <p class="vital__time" data-vital-time>Terakhir di perbarui 21 okt 2026, 08:30</p>
                </article>
                <article class="card vital">
                    <h3><span class="icon-box icon-box--lg icon--scaleLine" data-icon="scaleLine"></span>Berat Badan
                    </h3>
                    <p class="vital__value" data-vital="wt">52 kg</p>
                    <span class="badge" data-vital-badge>Normal</span>
                    <p class="vital__time" data-vital-time>Terakhir di perbarui 21 okt 2026, 08:30</p>
                </article>
            </div>
        </section>

        <section class="section log log--health">
            <div class="section__head">
                <div>
                    <h2 class="section__title"><span class="icon-box icon-box--sm" data-icon="history"></span>Log
                        Catatan Riwayat Kesehatan</h2>
                    <p class="section__sub">Daftar entri pengukuran terbaru yang berhasil dicatat</p>
                </div>
                <button class="btn btn--outline btn--export" type="button" data-print><span class="btn__icon"
                        data-icon="file"></span>Ekspor PDF</button>
            </div>
            <div class="table-wrap">
                <table class="table">
                    <colgroup>
                        <col style="width:21.7%">
                        <col style="width:15.75%">
                        <col style="width:17.1%">
                        <col style="width:14.9%">
                        <col style="width:13.7%">
                        <col>
                    </colgroup>
                    <thead>
                        <tr>
                            <th scope="col">WAKTU/TANGGAL</th>
                            <th scope="col">DETAK JANTUNG</th>
                            <th scope="col">TEKANAN DARAH</th>
                            <th scope="col">GULA DARAH</th>
                            <th scope="col">BERAT BADAN</th>
                            <th scope="col">STATUS</th>
                        </tr>
                    </thead>
                    <tbody id="history-body"></tbody>
                </table>
            </div>
        </section>
    </main>

    <footer class="footer" id="site-footer"></footer>

    <script src="{{ asset('js/global.js') }}"></script>
    <script src="{{ asset('js/hs-icons.js') }}"></script>
    <script src="{{ asset('js/hs-common.js') }}"></script>
    <script src="{{ asset('js/kesehatan.js') }}"></script>
</body>

</html>