<!DOCTYPE html>
<html lang="id">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Rekomendasi - HeartSync</title>
    <link rel="icon" href="{{ asset('assets/hs/logo.png') }}">
    <link rel="stylesheet" href="{{ asset('css/hs-common.css') }}">
    <link rel="stylesheet" href="{{ asset('css/rekomendasi.css') }}">
    <script src="{{ asset('js/hs-guard.js') }}"></script>
    <link rel="stylesheet" href="{{ asset('css/hs-loader.css') }}">
</head>

<body data-page="rekomendasi">
    <script src="{{ asset('js/hs-loader.js') }}"></script>

    <header class="header" id="site-header"></header>

    <main class="container main">
        <section class="hero" id="hero"></section>

        <section class="section" id="makanan">
            <div class="section__head">
                <div>
                    <h2 class="section__title"><span class="icon-box icon-box--sm" data-icon="utensils"></span>Rekomendasi Makanan</h2>
                    <p class="section__sub">Temukan pilihan makanan yang mendukung kesehatan jantungmu dan membangun pola hidup sehat.</p>
                </div>
            </div>
            <div class="grid rec-grid">
                <article class="card meal">
                    <p class="rec-label">Rekomendasi Makanan</p>
                    <h3>Sarapan</h3>
                    <div class="meal__main">
                        <img src="{{ asset('assets/hs/sarapan.png') }}" width="92" height="92" alt="Ikan goreng, telur, timun, dan selada">
                        <div class="meal__info">
                            <ul class="dots"><li>Ikan Tuna</li><li>Telur</li><li>Timun</li><li>Selada</li></ul>
                            <p class="meal__cal">300 Kalori</p>
                        </div>
                    </div>
                    <h4>Camilan</h4>
                    <div class="snack">
                        <img src="{{ asset('assets/hs/edamame.png') }}" width="72" height="72" alt="Edamame">
                        <div class="meal__info">
                            <ul class="dots"><li>Edamame</li></ul>
                            <p class="meal__cal">110 Kalori</p>
                        </div>
                    </div>
                </article>
                <article class="card meal">
                    <p class="rec-label">Rekomendasi Makanan</p>
                    <h3>Makan Siang</h3>
                    <div class="meal__main">
                        <img src="{{ asset('assets/hs/makan-siang-ayam.png') }}" width="92" height="92" alt="Dada ayam, telur, brokoli, jamur, dan tomat ceri">
                        <div class="meal__info">
                            <ul class="dots"><li>Dada Ayam</li><li>Telur</li><li>Brokoli</li><li>Jamur</li><li>Tomat Ceri</li></ul>
                            <p class="meal__cal">350 Kalori</p>
                        </div>
                    </div>
                    <h4>Camilan</h4>
                    <div class="snack">
                        <img src="{{ asset('assets/hs/pepaya.png') }}" width="72" height="72" alt="Pepaya">
                        <div class="meal__info">
                            <ul class="dots"><li>Pepaya</li></ul>
                            <p class="meal__cal">60 Kalori</p>
                        </div>
                    </div>
                </article>
                <article class="card meal">
                    <p class="rec-label">Rekomendasi Makanan</p>
                    <h3>Makan Malam</h3>
                    <div class="meal__main">
                        <img src="{{ asset('assets/hs/makan-malam.png') }}" width="92" height="92" alt="Sup jamur dan kembang tahu">
                        <div class="meal__info">
                            <ul class="dots"><li>Jamur</li><li>Kembang Tahu</li><li>Tomat</li><li>Daun Bawang</li></ul>
                            <p class="meal__cal">200 Kalori</p>
                        </div>
                    </div>
                    <h4>Camilan</h4>
                    <div class="snack">
                        <img src="{{ asset('assets/hs/crackers.png') }}" width="72" height="72" alt="Crackers">
                        <div class="meal__info">
                            <ul class="dots"><li>Crackers</li></ul>
                            <p class="meal__cal">60 Kalori</p>
                        </div>
                    </div>
                </article>
            </div>
        </section>

        <section class="section" id="olahraga">
            <div class="section__head">
                <div>
                    <h2 class="section__title"><span class="icon-box icon-box--sm icon-box--round" data-icon="dumbbell"></span>Rekomendasi Olahraga</h2>
                    <p class="section__sub">Dapatkan pilihan aktivitas fisik sesuai kemampuan untuk menjaga kebugaran dan mendukung kesehatan jantung</p>
                </div>
            </div>
            <div class="grid rec-grid">
                <article class="card sport">
                    <p class="rec-label">Rekomendasi Olahraga</p>
                    <h3>Yoga</h3>
                    <div class="sport__body">
                        <img src="{{ asset('assets/hs/yoga.png') }}" width="88" height="88" alt="Perempuan berlatih yoga di taman">
                        <p>Memadukan gerakan lambat dengan pernapasan terkontrol untuk menjaga tekanan darah dan meredakan stres.</p>
                    </div>
                </article>
                <article class="card sport">
                    <p class="rec-label">Rekomendasi Olahraga</p>
                    <h3>Bersepeda santai</h3>
                    <div class="sport__body">
                        <img src="{{ asset('assets/hs/sepeda.png') }}" width="88" height="88" alt="Orang-orang bersepeda di taman">
                        <p>Dapat dilakukan menggunakan sepeda biasa atau sepeda statis selama 15–30 menit per hari untuk memperkuat otot jantung.</p>
                    </div>
                </article>
                <article class="card sport">
                    <p class="rec-label">Rekomendasi Olahraga</p>
                    <h3>Berjalan Santai</h3>
                    <div class="sport__body">
                        <img src="{{ asset('assets/hs/jalan-santai.png') }}" width="88" height="88" alt="Pria berjalan santai di bawah pepohonan">
                        <p>Dilakukan selama minimal 30 menit per hari, 3 hingga 5 kali seminggu, untuk melancarkan sirkulasi darah tanpa membebani sendi.</p>
                    </div>
                </article>
            </div>
        </section>
    </main>

    <script src="{{ asset('js/global.js') }}"></script>
    <script src="{{ asset('js/hs-icons.js') }}"></script>
    <script src="{{ asset('js/hs-common.js') }}"></script>
    <script src="{{ asset('js/rekomendasi.js') }}"></script>
</body>

</html>
