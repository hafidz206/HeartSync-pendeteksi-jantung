<!DOCTYPE html>
<html lang="id">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Profil - HeartSync</title>
    <link rel="icon" href="{{ asset('assets/hs/logo.png') }}">
    <link rel="stylesheet" href="{{ asset('css/hs-common.css') }}">
    <link rel="stylesheet" href="{{ asset('css/profil.css') }}">
    <script src="{{ asset('js/hs-guard.js') }}"></script>
    <link rel="stylesheet" href="{{ asset('css/hs-loader.css') }}">
</head>

<body data-page="profil">
    <script src="{{ asset('js/hs-loader.js') }}"></script>

    <header class="header" id="site-header"></header>

    <main class="container main main--profile">
        <div class="profile__banner" aria-hidden="true"></div>
        <section class="profile__identity">
            <img class="profile__avatar" src="{{ asset('assets/hs/avatar-profil.png') }}" width="148" height="148" alt="Foto profil">
            <div>
                <h1 data-user-name>Nurrahmah</h1>
                <p class="profile__email" data-user-email>nurrahmah@gmail.com</p>
                <p class="profile__member">Member HeartSync</p>
            </div>
        </section>

        <div class="grid profile__grid">
            <section class="card menu">
                <h2>AKUN SAYA</h2>
                <ul>
                    <li><button type="button" data-soon="Data Diri"><strong>Data Diri</strong><span>Nama, email, dan jenis kelamin</span></button></li>
                    <li><a href="{{ url('/data') }}"><strong>Data Kesehatan</strong><span>Tinggi badan, berat badan, dan riwayat kesehatan</span></a></li>
                    <li><a href="{{ url('/kesehatan') }}"><strong>Hasil Klasifikasi</strong><span>Melihat hasil klasifikasi sebelumnya</span></a></li>
                    <li><a href="{{ url('/rekomendasi') }}"><strong>Hasil Rekomendasi Saya</strong><span>Melihat rekomendasi kesehatan yang sesuai</span></a></li>
                </ul>
            </section>

            <section class="card menu">
                <h2>PENGATURAN</h2>
                <ul>
                    <li><button type="button" data-soon="Notifikasi"><strong>Notifikasi</strong><span>Pengingat aktivitas dan kebiasaan sehat</span></button></li>
                    <li><button type="button" data-soon="Privasi dan Keamanan"><strong>Privasi dan Keamanan</strong><span>Ubah kata sandi dan kelola data akun</span></button></li>
                    <li><button type="button" data-soon="Tentang"><strong>Tentang</strong><span>Informasi aplikasi dan tujuan penggunaannya</span></button></li>
                    <li><button type="button" class="menu__logout" id="logoutBtn"><strong>Keluar dari akun</strong><span>Akhiri sesi pada perangkat ini</span></button></li>
                </ul>
            </section>
        </div>
    </main>

    <script src="{{ asset('js/global.js') }}"></script>
    <script src="{{ asset('js/hs-icons.js') }}"></script>
    <script src="{{ asset('js/hs-common.js') }}"></script>
    <script src="{{ asset('js/profil.js') }}"></script>
</body>

</html>
