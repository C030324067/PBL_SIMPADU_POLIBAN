<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Data Mahasiswa - SIMPADU</title>
    <link rel="stylesheet" href="{{ asset('assets/css/admin/datamahasiswa-admin.css') }}">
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
            <li>
                <a href="{{ url('/dashboard-admin') }}">
                    <i class="fa-solid fa-house"></i>
                    <span>Beranda</span>
                </a>
            </li>
            <li class="active">
                    <a href="{{ url('/datamahasiswa-admin') }}">
                        <i class="fa-solid fa-user-graduate"></i>
                        <span>Data Mahasiswa</span>
                    </a>
            </li>
        </ul>
    </aside>

    <main class="main-content">
        
        <header class="header">
            <div class="header-left">
                <button class="toggle-btn">
                    <i class="fa-solid fa-bars"></i>
                </button>
                <div class="title-area">
                    <h2 id="mainTitleHeader">Dashboard</h2>
                    <p id="subTitleHeader">Selamat Datang Admin</p>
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
        </header>

        <div class="content-wrapper">
            
            <div class="filter-action-row">
                <div class="filter-search-box">
                    <i class="fa-solid fa-magnifying-glass"></i>
                    <input type="text" id="searchMhs" placeholder="Cari Mahasiswa...">
                </div>

                <div class="filter-select-box">
                    <select id="filterProdi">
                        <option value="">Semua Program Studi</option>
                        <option value="Teknik Informatika">Teknik Informatika</option>
                        <option value="Teknik Elektro">Teknik Elektro</option>
                        <option value="Sistem Informasi Kota Cerdas">Sistem Informasi Kota Cerdas</option>
                    </select>
                </div>

                <div class="filter-select-box">
                    <select id="filterStatus">
                        <option value="">Semua Status</option>
                        <option value="Aktif">Aktif</option>
                        <option value="Non-Aktif">Non-Aktif</option>
                        <option value="Cuti">Cuti</option>
                    </select>
                </div>

                <div class="filter-select-box">
                    <select id="filterAngkatan">
                        <option value="">Semua Tahun Ajaran</option>
                        <option value="2024">2024/2025</option>
                        <option value="2025">2025/2026</option>
                        <option value="2026">2026/2027</option>
                    </select>
                </div>
            </div>

    <div class="table-container-card">
        <div class="table-card-header">
            <h3>Data Mahasiswa Terbaru</h3>

            <button class="btn-tambah" onclick="bukaModal()">
                <i class="fa-solid fa-plus"></i> Tambah Data
            </button>

            </div>
                <div class="responsive-table-wrapper">
                    <table class="table-admin-custom">
                        <thead>
                            <tr>
                                <th style="width: 15%;">NIM</th>
                                <th style="width: 25%;">Nama</th>
                                <th style="width: 25%;">Program Studi</th>
                                <th style="width: 10%;">Semester</th>
                                <th style="width: 10%;">Status</th>
                                <th style="width: 15%;">Aksi</th>
                            </tr>
                        </thead>
                        <tbody id="mahasiswaTableBody">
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

           <div id="detailMahasiswaArea" class="detail-profile-section" style="display: none;">
    
    <div class="profile-header-card">
        <div class="profile-meta-left">
            <div class="profile-avatar-icon">
                <i class="fa-solid fa-circle-user"></i>
            </div>
            <div class="profile-meta-text">
                <h2 id="detailNamaHeader">--</h2>
                <p id="detailNimHeader">--</p>
                <span id="detailStatus" class="badge">--</span>
            </div>
        </div>
        <div id="actionBtnContainer">
            <button class="btn-edit-direct" onclick="masukModeEdit()">
                <i class="fa-solid fa-pen-to-square"></i> Edit Data
            </button>
        </div>
    </div>

    <div class="profile-info-card">
        <h3 class="card-section-title">Profile Mahasiswa</h3>
        <h4 class="card-section-subtitle">Informasi Akademik</h4>
        
        <div class="info-grid-list">
            <div class="info-item">
                <span class="info-label">Nama Lengkap</span>
                <span class="info-colon">:</span>
                <span id="detailNama" class="info-value">--</span>
            </div>
            <div class="info-item">
                <span class="info-label">Jurusan</span>
                <span class="info-colon">:</span>
                <span id="detailJurusan" class="info-value">--</span>
            </div>
            <div class="info-item">
                <span class="info-label">Semester</span>
                <span class="info-colon">:</span>
                <span id="detailSemester" class="info-value">--</span>
            </div>
            <div class="info-item">
                <span class="info-label">Tahun Akademik</span>
                <span class="info-colon">:</span>
                <span id="detailAngkatan" class="info-value">--</span>
            </div>
            <div class="info-item">
                <span class="info-label">Dosen Wali</span>
                <span class="info-colon">:</span>
                <span class="info-value">Isna Wardiah, M.T.</span>
            </div>
            <div class="info-item">
                <span class="info-label">IPK</span>
                <span class="info-colon">:</span>
                <span class="info-value">3.80</span>
            </div>
            <div class="info-item">
                <span class="info-label">Status</span>
                <span class="info-colon">:</span>
                <span id="detailStatusTeks" class="badge">--</span>
            </div>
        </div>
    </div>

    <div class="profile-info-card">
    <h3 class="card-section-title">Kontak</h3>
    <div class="info-grid-list">
        <div class="info-item">
            <span class="info-label"><i class="fa-solid fa-envelope" style="color: #3B82F6;"></i>Email</span>
            <span class="info-colon">:</span>
            <span id="detailEmail" class="info-value">--</span>
        </div>
        <div class="info-item">
            <span class="info-label"><i class="fa-solid fa-phone" style="color: #3B82F6;"></i>NO. HP</span>
            <span class="info-colon">:</span>
            <span id="detailHp" class="info-value">0812345678</span>
        </div>
        <div class="info-item">
            <span class="info-label"><i class="fa-solid fa-location-dot" style="color: #3B82F6;"></i>Alamat</span>
            <span class="info-colon">:</span>
            <span id="detailAlamat" class="info-value">Sekumpul Ujung, Martapura</span>
        </div>
    </div>
</div>

   <div class="profile-info-card">
    <h3 class="card-section-title">Riwayat Singkat</h3>
    
    <div class="timeline-container">
        <div class="timeline-item">
            <div class="timeline-left">
                <div class="timeline-dot dot-aktif"></div>
                <div class="timeline-line"></div>
            </div>
            <div class="timeline-content">
                <p class="timeline-text">Status Di ubah Menjadi <strong>Aktif</strong></p>
                <small class="timeline-author">Oleh Admin Akademik</small>
            </div>
            <div class="timeline-time-box">
                <div class="time-row"><span class="time-label">Tanggal</span> <span class="time-val" id="historyTglAktif">04-02-2025</span></div>
                <div class="time-row"><span class="time-label">Jam</span> <span class="time-val" id="historyJamAktif">12.00</span></div>
            </div>
        </div>

        <div class="timeline-item">
            <div class="timeline-left">
                <div class="timeline-dot dot-nonaktif"></div>
                <div class="timeline-line"></div>
            </div>
            <div class="timeline-content">
                <p class="timeline-text">Status Di ubah Menjadi <strong>NonAktif</strong></p>
                <small class="timeline-author">Oleh Admin Akademik</small>
            </div>
            <div class="timeline-time-box">
                <div class="time-row"><span class="time-label label-red">Tanggal</span> <span class="time-val">-</span></div>
                <div class="time-row"><span class="time-label label-red">Jam</span> <span class="time-val">-</span></div>
            </div>
        </div>

        <div class="timeline-item">
            <div class="timeline-left">
                <div class="timeline-dot dot-cuti"></div>
                </div>
            <div class="timeline-content">
                <p class="timeline-text">Status Di ubah Menjadi <strong>Cuti</strong></p>
                <small class="timeline-author">Oleh Admin Akademik</small>
            </div>
            <div class="timeline-time-box">
                <div class="time-row"><span class="time-label label-yellow">Tanggal</span> <span class="time-val">-</span></div>
                <div class="time-row"><span class="time-label label-yellow">Jam</span> <span class="time-val">-</span></div>
            </div>
        </div>
    </div>
    
       <div class="back-btn-wrapper" style="margin-top: 30px;">
        <button onclick="kembaliKeTabel()" class="btn-back-custom">
            <i class="fa-solid fa-arrow-left"></i> Kembali ke Daftar
        </button>
    </div>
</div>

<!-- TUTUP detailMahasiswaArea -->
</div>

<!-- POPUP SUCCESS -->
<div id="successPopup" class="popup-overlay">
    <div class="popup-card">
        <div class="popup-icon">
            <i class="fa-solid fa-circle-check"></i>
        </div>
        <h3 class="popup-title">Berhasil!</h3>
        <p class="popup-message">Data telah tersimpan di server</p>
        <button class="popup-btn" onclick="tutupPopup()">Oke</button>
    </div>
</div>

<!-- MODAL TAMBAH -->
<div id="modalTambah" class="modal-overlay" style="display: none;"> <div class="modal-card-combined">
        
        <div class="modal-header-part">
            <div class="header-left-content">
               <img src="{{ asset('assets/images/logo_poliban.png') }}" alt="Logo Poliban" class="logo-img">
                <div class="header-logo-fallback" style="display:none;"><i class="fa-solid fa-university"></i></div>
                
                <div class="header-text">
                    <h2>TAMBAH MAHASISWA</h2>
                    <p>Mahasiswa <span class="breadcrumb-separator">&gt;</span> Tambah Mahasiswa</p>
                </div>
            </div>
        </div>

        <div class="modal-divider-line"></div>

        <div class="modal-body-part">
            <h3 class="form-card-title">DATA PRIBADI</h3>
            
            <form id="formTambahMahasiswa">
                <div class="form-group-custom">
                    <label class="form-label-custom">NIM</label>
                    <div class="input-group-custom">
                        <span class="input-addon-icon"><i class="fa-solid fa-id-card"></i></span>
                        <input type="text" id="inputNim" placeholder="Masukkan NIM" required>
                    </div>
                </div>

                <div class="form-group-custom">
                    <label class="form-label-custom">Nama Lengkap</label>
                    <div class="input-group-custom">
                        <span class="input-addon-icon"><i class="fa-solid fa-user"></i></span>
                        <input type="text" id="inputNama" placeholder="Masukkan Nama Lengkap" required>
                    </div>
                </div>

                <div class="form-group-custom">
                    <label class="form-label-custom">Program Studi</label>
                    <div class="input-group-custom">
                        <span class="input-addon-icon"><i class="fa-solid fa-book-bookmark"></i></span>
                        <select id="inputProdi" required>
                            <option value="" disabled selected>Masukkan Program Studi</option>
                            <option value="Teknik Informatika">Teknik Informatika</option>
                            <option value="Teknik Listrik">Teknik Listrik</option>
                            <option value="Elektronika">Elektronika</option>
                            <option value="Sistem Informasi Kota Cerdas">Sistem Informasi Kota Cerdas</option>
                        </select>
                    </div>
                </div>

                <div class="form-group-custom">
                    <label class="form-label-custom">Semester</label>
                    <div class="input-group-custom">
                        <span class="input-addon-icon"><i class="fa-solid fa-book-open"></i></span>
                        <select id="inputSmstr" required>
                            <option value="1">Semester 1</option>
                            <option value="2">Semester 2</option>
                            <option value="3">Semester 3</option>
                            <option value="4">Semester 4</option>
                            <option value="5">Semester 5</option>
                            <option value="6">Semester 6</option>
                            <option value="7">Semester 7</option>
                            <option value="8">Semester 8</option>
                        </select>
                    </div>
                </div>

                <div class="form-group-custom">
                    <label class="form-label-custom">Dosen Wali</label>

                    <div class="input-group-custom">
                        <div class="input-addon-icon">
                            <i class="fas fa-user"></i>
                        </div>

                        <select id="inputDosenWali">
                            <option value="">Pilih Dosen Wali</option>
                        </select>
                    </div>
                </div>

                <div class="form-actions-custom">
                    <button type="button" class="btn-custom-batal" onclick="tutupModal()"> Batal </button>
                    <button type="submit" class="btn-custom-simpan">Simpan Data</button>
                </div>
            </form>
        </div>

    </div>
</div>

<div id="confirmDeleteModal" class="modal-confirm-overlay" style="display: none;">
    <div class="modal-confirm-box">
        <div class="modal-confirm-icon">
            <i class="fa-solid fa-triangle-exclamation"></i>
        </div>
        <h3>Konfirmasi Hapus</h3>
        <p id="confirmDeleteMessage">Apakah Anda yakin ingin menghapus data mahasiswa ini?</p>
        
        <div class="modal-confirm-buttons">
            <button type="button" class="btn-confirm-cancel" onclick="tutupPopupHapus()">Batal</button>
            <button type="button" id="btnEksekusiHapus" class="btn-confirm-yes">Ya, Hapus</button>
        </div>
    </div>
</div>

<script src="{{ asset('assets/js/admin/datamahasiswa-admin.js') }}"></script>
</body>
</html>