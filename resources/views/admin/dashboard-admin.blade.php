<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dashboard Admin - SIMPADU</title>
    <link rel="stylesheet" href="{{ asset('assets/css/admin/dashboard-admin.css') }}">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
</head>
<body>

<div class="container">

    <aside class="sidebar" id="sidebar">
        <div class="logo-wrapper">
            <img src="{{ asset('assets/images/logo_poliban.png') }}" alt="Logo Poliban" class="logo-img">
            <div class="logo-text">
                <h3>SIMPADU</h3>
                <p>Sistem Informasi Poliban</p>
            </div>
        </div>

        <ul class="menu">
            <li class="active">
                <a href="{{ url('/dashboard-admin') }}">
                    <i class="fa-solid fa-house"></i>
                    <span>Beranda</span>
                </a>
            </li>
            <li>
                <a href="{{ url('/admin/data-mahasiswa') }}">
                    <i class="fa-solid fa-user-graduate"></i>
                    <span>Data Mahasiswa</span>
                </a>
            </li>
        </ul>
    </aside>

    <div class="overlay" id="overlay"></div>

    <main class="main-content">
        
        <header class="header">
            <div class="header-left">
                <button id="sidebarToggle" class="toggle-btn">
                    <i class="fa-solid fa-bars"></i>
                </button>
                <div class="title-area">
                    <h2>Dashboard</h2>
                    <p>Selamat Datang Admin</p>
                </div>
            </div>
            
            <div class="header-right">
                <div class="admin-profile-wrapper">
                    <div class="admin-profile-box" id="adminProfileToggle">
                        <div class="admin-avatar">
                            <i class="fa-solid fa-user-shield"></i>
                        </div>
                        <div class="admin-text">
                            <h4>Admin</h4>
                            <p>Admin Mahasiswa</p>
                        </div>
                    </div>

                    <div class="profile-dropdown-menu" id="adminProfilePopup">
                        <div class="dropdown-header-profile">
                            <h4>Admin Mahasiswa</h4>
                            <p>admin.simpadu@poliban.ac.id</p>
                            <span class="badge-role">Super Admin</span>
                        </div>
                        
                        <hr class="dropdown-divider">

                        <a href="#" onclick="logoutSistem(event)" class="btn-logout-dropdown">
                            <i class="fa-solid fa-right-from-bracket"></i>
                            <span>Keluar</span>
                        </a>
                    </div>
                </div>
            </div>
        </header> <div class="content-wrapper">
            
            <div class="stats-grid">
                <div class="stat-card card-total">
                    <div class="stat-icon"><i class="fa-solid fa-users"></i></div>
                    <div class="stat-info">
                        <span class="stat-label">Total Mahasiswa</span>
                        <h3 id="countTotal">--</h3>
                        <p class="stat-unit">Orang</p>
                    </div>
                </div>
                <div class="stat-card card-active">
                    <div class="stat-icon"><i class="fa-solid fa-user-check"></i></div>
                    <div class="stat-info">
                        <span class="stat-label">Total Mahasiswa Aktif</span>
                        <h3 id="countActive">--</h3>
                        <p class="stat-unit">Orang</p>
                    </div>
                </div>
                <div class="stat-card card-inactive">
                    <div class="stat-icon"><i class="fa-solid fa-user-slash"></i></div>
                    <div class="stat-info">
                        <span class="stat-label">Total Mahasiswa Non-Aktif</span>
                        <h3 id="countInactive">--</h3>
                        <p class="stat-unit">Orang</p>
                    </div>
                </div>
                <div class="stat-card card-leave">
                    <div class="stat-icon"><i class="fa-solid fa-user-clock"></i></div>
                    <div class="stat-info">
                        <span class="stat-label">Total Mahasiswa Cuti</span>
                        <h3 id="countLeave">--</h3>
                        <p class="stat-unit">Orang</p>
                    </div>
                </div>
            </div>

            <div class="table-container-card">
                <div class="table-card-header">
                    <h3>Data Mahasiswa Terbaru</h3>
                </div>

                <div class="table-header-actions">
                    <div class="search-box">
                        <i class="fa-solid fa-magnifying-glass"></i>
                        <input type="text" id="tableSearch" placeholder="Cari NIM atau nama mahasiswa...">
                    </div>
                </div>

                <div class="responsive-table-wrapper">
                    <table class="table-admin-custom" id="mahasiswaTable">
                        <thead>
                            <tr>
                                <th style="width: 15%;">NIM</th>
                                <th style="width: 25%;">Nama</th>
                                <th style="width: 25%;">Program Studi</th>
                                <th style="width: 10%;">Semester</th>
                                <th style="width: 10%;">Status</th>
                                <th style="width: 15%; text-align: center;">Aksi</th>
                            </tr>
                        </thead>
                        <tbody id="tableBody">
                            </tbody>
                    </table>
                </div>

                <div class="table-footer-pagination">
                    <button class="btn-pag-arrow" disabled><i class="fa-solid fa-chevron-left"></i></button>
                    <div class="pag-numbers">
                        <button class="page-num active">1</button>
                        <button class="page-num">2</button>
                        <button class="page-num">3</button>
                        <span class="pag-dots">...</span>
                        <button class="page-num">252</button>
                    </div>
                    <button class="btn-pag-arrow"><i class="fa-solid fa-chevron-right"></i></button>
                </div>
            </div>

        </div>
    </main>
</div>

<div id="detailModal" class="modal">
    <div class="modal-content">
        <div class="modal-header">
            <h3>Detail Data Mahasiswa</h3>
            <button class="close-modal" onclick="closeModal()">&times;</button>
        </div>
        <div class="modal-body">
            <div class="detail-row">
                <span class="detail-label">NIM</span>
                <span class="detail-value" id="modalNim">--</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Nama Lengkap</span>
                <span class="detail-value" id="modalNama">--</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Program Studi</span>
                <span class="detail-value" id="modalProdi">--</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Semester</span>
                <span class="detail-value" id="modalSemester">--</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Status Akademik</span>
                <span id="modalStatus">--</span>
            </div>
        </div>
        <div class="modal-footer">
            <button class="btn-close-footer" onclick="closeModal()">Tutup</button>
        </div>
    </div>
</div>


<script src="{{ asset('assets/js/admin/dashboard-admin.js') }}"></script>
</body>
</html>