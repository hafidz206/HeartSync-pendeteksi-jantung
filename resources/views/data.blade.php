<!DOCTYPE html>
<html lang="id">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Data - HeartSync</title>
    <link rel="icon" href="{{ asset('assets/hs/logo.png') }}">
    <link rel="stylesheet" href="{{ asset('css/hs-common.css') }}">
    <link rel="stylesheet" href="{{ asset('css/data.css') }}">
    <script src="{{ asset('js/hs-guard.js') }}"></script>
    <link rel="stylesheet" href="{{ asset('css/hs-loader.css') }}">
</head>

<body data-page="data">
    <script src="{{ asset('js/hs-loader.js') }}"></script>

    <header class="header" id="site-header"></header>

    <main class="container main">
        <section class="hero" id="hero"></section>

        <section class="section">
            <div class="section__head">
                <div>
                    <h2 class="section__title"><span class="icon-box icon-box--sm" data-icon="chartLine"></span>Rekap
                        Data Kesehatan</h2>
                    <p class="section__sub">Pantau grafik, tren dan log riwayat vitalitas tubuh anda secara aktual</p>
                </div>
            </div>
            <div class="toolbar">
                <div class="tabs" role="group" aria-label="Filter Periode Data">
                    <button type="button" data-period="mingguan" aria-pressed="true">Mingguan</button>
                    <button type="button" data-period="bulanan" aria-pressed="false">Bulanan</button>
                    <button type="button" data-period="tahunan" aria-pressed="false">Tahunan</button>
                </div>
                <div class="toolbar__actions">
                    <button class="btn btn--primary btn--add" id="add-button" type="button"><span class="btn__icon"
                            data-icon="plus"></span>Tambah Data</button>
                    <button class="btn btn--outline btn--export" type="button" data-print><span class="btn__icon"
                            data-icon="file"></span>Ekspor PDF</button>
                </div>
            </div>
            <div class="grid grid--2">
                <article class="card trend">
                    <div class="trend__head">
                        <h3><span class="icon-box icon-box--md" data-icon="heartLine"></span><span>Grafik Tren Detak
                                Jantung &amp; Tekanan Darah</span></h3>
                        <label class="select-wrap">
                            <select class="select select--period" aria-label="Periode grafik"></select>
                            <span class="select-wrap__icon" data-icon="chevron"></span>
                        </label>
                    </div>
                    <p class="trend__desc">Pantau lonjakan dan rata-rata periodik Anda</p>
                    <ul class="legend">
                        <li style="--c:#e9373d">Detak Jantung</li>
                        <li style="--c:#4f8ff7">Tekanan Darah</li>
                    </ul>
                    <div class="chart" id="vital-chart" data-label="Grafik Tren Detak Jantung dan Tekanan Darah"
                        data-x-start="14" data-x-end="18" data-y-gap="10"></div>
                </article>
                <article class="card trend">
                    <div class="trend__head">
                        <h3><span class="icon-box icon-box--md" data-icon="syringe"></span><span>Grafik Tren Gula
                                Darah</span></h3>
                        <label class="select-wrap">
                            <select class="select select--period" aria-label="Periode grafik"></select>
                            <span class="select-wrap__icon" data-icon="chevron"></span>
                        </label>
                    </div>
                    <p class="trend__desc">Perbandingan fluktuasi harian</p>
                    <ul class="legend">
                        <li style="--c:#f5b700">Gula Darah</li>
                    </ul>
                    <div class="chart" id="sugar-chart" data-label="Grafik Tren Gula Darah" data-x-start="14"
                        data-x-end="18" data-y-gap="10"></div>
                </article>
            </div>
        </section>

        <section class="section log">
            <div class="section__head">
                <div>
                    <h2 class="section__title"><span class="icon-box icon-box--sm" data-icon="history"></span>Log
                        Catatan Riwayat Kesehatan</h2>
                    <p class="section__sub">Daftar entri pengukuran terbaru yang berhasil dicatat</p>
                </div>
                <button class="btn btn--outline btn--export" type="button" data-print><span class="btn__icon"
                        data-icon="file"></span>Ekspor PDF</button>
            </div>
            <div class="table-wrap table-wrap--striped-gap">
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

        <!-- Modal Tambah Data Pengukuran -->
        <dialog class="dialog" id="modal" aria-labelledby="modalTitle">
            <div class="dialog__head">
                <h2 id="modalTitle">Tambah Data Pengukuran</h2>
                <button type="button" class="dialog__close" id="mclose" aria-label="Tutup Modal">&times;</button>
            </div>
            <p class="dialog__sub">Masukkan hasil pencatatan vitalitas terbaru Anda</p>
            <form id="mform">
                <label class="field" for="m-hr">Detak jantung (bpm)
                    <span class="field__input"><input id="m-hr" name="hr" type="number" min="30" max="220" value="79"
                            required><span>Bpm</span></span>
                </label>
                <label class="field" for="m-bp">Tekanan darah (mmHg)
                    <span class="field__input"><input id="m-bp" name="bp" inputmode="text"
                            pattern="[0-9]{2,3}/[0-9]{2,3}" value="110/70" placeholder="110/70"
                            required><span>mmHg</span></span>
                </label>
                <label class="field" for="m-gl">Gula darah (mg/dl)
                    <span class="field__input"><input id="m-gl" name="gl" type="number" min="30" max="600" value="98"
                            required><span>mg/dl</span></span>
                </label>
                <label class="field" for="m-wt">Berat badan (kg)
                    <span class="field__input"><input id="m-wt" name="wt" type="number" min="10" max="300" value="52"
                            required><span>kg</span></span>
                </label>
                <div class="dialog__actions">
                    <button type="button" class="btn btn--outline" id="mcancel">Batal</button>
                    <button type="submit" class="btn btn--primary">Simpan Data</button>
                </div>
            </form>
        </dialog>
    </main>

    <footer class="footer" id="site-footer"></footer>

    <script src="{{ asset('js/global.js') }}"></script>
    <script src="{{ asset('js/hs-icons.js') }}"></script>
    <script src="{{ asset('js/hs-chart.js') }}"></script>
    <script src="{{ asset('js/hs-common.js') }}"></script>
    <script src="{{ asset('js/data.js') }}"></script>
</body>

</html>