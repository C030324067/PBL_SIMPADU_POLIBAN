<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SIAKAD - Tagihan Mahasiswa</title>
    <link rel="stylesheet" href="{{ asset('assets/css/mahasiswa/tagihan-mahasiswa.css') }}">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
</head>
<body>

<div class="overlay" id="overlay"></div>

<div class="container">

    <aside class="sidebar" id="sidebar">

        <div class="profile-wrapper">
            <div class="profile-box" id="profileToggle">
                <div class="avatar">
                    <img src="{{ asset('assets/images/foto.jpg') }}" alt="Foto Profile" style="width: 100%; height: 100%; object-fit: cover; border-radius: 50%;">
                </div>
                <div class="profile-text">
                    <h4>-</h4>
                    <p>-</p>
                </div>
            </div>

           <div class="profile-popup" id="profilePopup">

                <div class="popup-profile-header">
                    <div class="avatar small">
                        <img src="{{ asset('assets/images/foto.jpg') }}" alt="Foto Profile" style="width: 100%; height: 100%; object-fit: cover; border-radius: 50%;">
                    </div>
                    <div class="profile-text-popup">
                        <h4>-</h4>
                        <p>-</p>
                    </div>
                </div>

                <div class="popup-academic-info">
                    <div class="academic-item">
                        <i class="fa-solid fa-graduation-cap"></i>
                        <div>
                            <small>Program Studi</small>
                            <span>D3 Teknik Informatika</span>
                        </div>
                    </div>

                    <div class="academic-item">
                        <i class="fa-solid fa-book-open"></i>
                        <div>
                            <small>Semester Aktif</small>
                            <span>Semester 4 (Genap)</span>
                        </div>
                    </div>

                    <div class="academic-item">
                        <i class="fa-solid fa-circle-check"></i>
                        <div>
                            <small>Status Mahasiswa</small>
                            <span class="status-active">Aktif</span>
                        </div>
                    </div>
                </div>

                <div class="popup-logout">
                    <a href="{{ url('/login') }}">
                        <i class="fa-solid fa-right-from-bracket"></i>
                        <span>Keluar</span>
                    </a>
                </div>
            </div>

            <ul class="menu">
                <li class="{{ Request::is('dashboard-mahasiswa') ? 'active' : '' }}">
                    <a href="{{ url('/dashboard-mahasiswa') }}">
                        <i class="fa-solid fa-house"></i>
                        <span>Beranda</span>
                    </a>
                </li>

                <li class="{{ Request::is('data-mahasiswa') ? 'active' : '' }}">
                    <a href="{{ url('/data-mahasiswa') }}">
                        <i class="fa-solid fa-id-card"></i>
                        <span>Data Mahasiswa</span>
                    </a>
                </li>

                <li class="{{ Request::is('matakuliah') ? 'active' : '' }}">
                    <a href="{{ url('/matakuliah') }}">
                        <i class="fa-solid fa-book-open"></i>
                        <span>Mata Kuliah</span>
                    </a>
                </li>

                <li class="{{ Request::is('presensi') ? 'active' : '' }}">
                    <a href="{{ url('/presensi') }}">
                        <i class="fa-solid fa-list-check"></i>
                        <span>Presensi</span>
                    </a>
                </li>

                <li class="{{ Request::is('tagihan-mahasiswa') ? 'active' : '' }}">
                    <a href="{{ url('/tagihan-mahasiswa') }}">
                        <i class="fa-solid fa-wallet"></i>
                        <span>Tagihan Pembayaran</span>
                    </a>
                </li>
            </ul>
        </div>
    </aside>

    <main class="main-content">
        <div class="breadcrumb">
            <button class="btn-toggle-sidebar" id="toggleBtn">
                <i class="fa-solid fa-bars"></i>
            </button>
            <h2 class="page-title" style="margin-bottom: 0; margin-left: 5px;">Tagihan Mahasiswa</h2>
        </div>

        <div class="billing-grid" id="billingGridContainer">
            <div style="text-align: center; padding: 40px; color: #666; font-family: 'Manrope', sans-serif; width: 100%;">
                <i class="fa-solid fa-spinner fa-spin" style="font-size: 24px; margin-bottom: 10px; color: #0284c7;"></i>
                <p>Sedang mengambil rincian tagihan dari server...</p>
            </div>
        </div>
    </main>

</div>

<script src="{{ asset('assets/js/mahasiswa/tagihan-mahasiswa.js') }}"></script>
</body>
</html>