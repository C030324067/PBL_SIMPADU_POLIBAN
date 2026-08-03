<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dashboard Mahasiswa</title>
    <link rel="stylesheet" href="{{ asset('assets/css/mahasiswa/dashboard-mahasiswa.css') }}">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
</head>
<body>

    <div id="overlay" class="overlay"></div> 

    <div class="container">

        <aside class="sidebar" id="sidebar">
            
            <div class="profile-wrapper">
                <div class="profile-box" id="profileToggle">
                    <div class="avatar">
                        <img src="{{ asset('assets/images/foto.jpg') }}" alt="Foto Risma" style="width: 100%; height: 100%; object-fit: cover; border-radius: 50%;">
                    </div>
                    <div class="profile-text">
                        <h4>Risma</h4>
                        <p>C030324006</p>
                    </div>
                </div>

            <div class="profile-popup" id="profilePopup">

                <div class="popup-profile-header">
                    <div class="avatar small">
                    <img src="{{ asset('assets/images/foto.jpg') }}" alt="Foto Risma" style="width: 100%; height: 100%; object-fit: cover; border-radius: 50%;">
                    </div>

                    <div class="profile-text-popup">
                        <h4>Risma</h4>
                        <p>C030324006</p>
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
                <li class="active">
                    <a href="{{ url('/dashboard-mahasiswa') }}">
                        <i class="fa-solid fa-house"></i>
                        <span>Beranda</span>
                    </a>
                </li>
                <li>
                    <a href="{{ url('/data-mahasiswa') }}">
                        <i class="fa-solid fa-id-card"></i>
                        <span>Data Mahasiswa</span>
                    </a>
                </li>
                <li>
                    <a href="{{ url('/matakuliah') }}">
                        <i class="fa-solid fa-book-open"></i>
                        <span>Mata Kuliah</span>
                    </a>
                </li>
                <li>
                    <a href="{{ url('/presensi') }}">
                        <i class="fa-solid fa-list-check"></i>
                        <span>Presensi</span>
                    </a>
                </li>
                <li>
                    <a href="{{ url('/tagihan-mahasiswa') }}">
                        <i class="fa-solid fa-wallet"></i>
                        <span>Tagihan Pembayaran</span>
                    </a>
                </li>
            </ul>
        </aside>

        <main class="main-content">

            <div class="header-welcome-section">
                <div class="header-left-title">
                    <button id="sidebarToggle" class="toggle-btn">
                        <i class="fa-solid fa-bars"></i>
                    </button>
                    <div>
                        <h2>HALO, <span id="dashboardSapaanNama">-</span> 👋</h2>
                        
                        <p class="academic-semester-status" id="dashboardSapaanProdi">
                            D3 Teknik Informatika
                        </p>
                        
                        <p class="sub-welcome">Selamat Datang di Sistem Informasi Akademik Terpadu (SIMPADU)</p>
                    </div>
                </div>
            </div>


            <div class="dashboard-double-column">
                
                <div class="panel-box">
                    <div class="panel-box-header">
                        <h3><i class="fa-solid fa-calendar-day"></i> Jadwal Kuliah Hari Ini</h3>
                    </div>
                    <div class="panel-box-body">
                        <div class="date-tag">Selasa, 28 April 2026</div>
                        <div class="schedule-row-item">

                <div class="schedule-top">
                    <span class="time-tag">
                        08:00 - 10:30
                    </span>
                </div>

                <h4 class="course-name">
                    Pemrograman Web Jilid II
                </h4>

                <div class="course-meta">
                    <span>
                        <i class="fa-solid fa-location-dot"></i>
                        Ruang 402
                    </span>

                    <span>
                        <i class="fa-solid fa-users"></i>
                        Kelas 3E
                    </span>
                </div>

            </div>
            <div class="schedule-row-item">

                <div class="schedule-top">
                    <span class="time-tag">
                        11:00 - 13:30
                    </span>
                </div>

                <h4 class="course-name">
                    Basis Data Lanjut
                </h4>

                <div class="course-meta">
                    <span>
                        <i class="fa-solid fa-location-dot"></i>
                        Lab Komputer 2
                    </span>

                    <span>
                        <i class="fa-solid fa-users"></i>
                        Kelas 3E
                    </span>
                </div>

            </div>
                    </div>
                </div>

                <div class="panel-box">

    <div class="panel-box-header">
        <h3>
            <i class="fa-solid fa-circle-info"></i>
            Informasi Akademik
        </h3>
    </div>

    <div class="panel-box-body">

        <div class="academic-info-list">

            <div class="academic-info-item">
                <span class="info-label">Status Mahasiswa</span>
                <span class="info-value success">Aktif</span>
            </div>

            <div class="academic-info-item">
                <span class="info-label">Semester Aktif</span>
                <span class="info-value">Semester 4</span>
            </div>

            <div class="academic-info-item">
                <span class="info-label">Tahun Akademik</span>
                <span class="info-value">2025/2026 Genap</span>
            </div>

            <div class="academic-info-item">
                <span class="info-label">Program Studi</span>
                <span class="info-value">D3 Teknik Informatika</span>
            </div>

            <div class="academic-info-item">
                <span class="info-label">Status UKT</span>
                <span class="info-value success">
                    <i class="fa-solid fa-circle-check"></i>
                    Lunas
                </span>
            </div>

        </div>

    </div>

</div>

             </div>
        </main>
    </div>

    <script defer src="{{ asset('assets/js/mahasiswa/dashboard-mahasiswa.js') }}"></script>
</body>
</html>