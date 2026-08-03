<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Mata Kuliah</title>
    <link rel="stylesheet" href="{{ asset('assets/css/mahasiswa/matakuliah.css') }}">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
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
                </div> <div class="profile-text">
                    <h4 id="sidebarNama">-</h4>
                    <p id="sidebarNim">-</p>
                </div>
            </div>

            <div class="profile-popup" id="profilePopup">
                <div class="popup-profile-header">
                    <div class="avatar small">
                        <img src="{{ asset('assets/images/foto.jpg') }}" alt="Foto Profile" style="width: 100%; height: 100%; object-fit: cover; border-radius: 50%;">
                    </div>
                    <div class="profile-text-popup">
                        <h4 id="popupNama">-</h4>
                        <p id="popupNim">-</p>
                    </div>
                </div>

                <div class="popup-academic-info">
                    <div class="academic-item">
                        <i class="fa-solid fa-graduation-cap"></i>
                        <div>
                            <small>Program Studi</small>
                            <span id="popupProdi">-</span>
                        </div>
                    </div>
                    <div class="academic-item">
                        <i class="fa-solid fa-book-open"></i>
                        <div>
                            <small>Semester Aktif</small>
                            <span id="popupSemester">-</span>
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
                <li>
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
                <li class="active">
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
        </div>
    </aside>

    <main class="main-content">

        <div class="header">
            <div class="header-left">
                <button id="sidebarToggle" class="toggle-btn">
                    <i class="fa-solid fa-bars"></i>
                </button>
                <div>
                    <h2>MATA KULIAH</h2>
                    <p>Daftar mata kuliah yang diambil</p>
                </div>
            </div>
        </div>

        <div class="info-box">
            <div class="info-item">
                <small>Nama Mahasiswa</small>
                <p id="infoNama">-</p>
            </div>
            <div class="info-item">
                <small>NIM</small>
                <p id="infoNim">-</p>
            </div>
            <div class="info-item">
                <small>Program Studi</small>
                <p id="infoProdi">-</p>
            </div>
            <div class="info-item">
                <small>Status Mahasiswa</small>
                <p id="infoStatus">Aktif</p>
            </div>
            <div class="info-item">
                <small>Semester</small>
                <p id="infoSemester">-</p>
            </div>
            <div class="info-item">
                <small>Dosen Wali</small>
                <p id="infoDosenWali">Isna Wardiani</p>
            </div>
            <div class="info-item">
                <small>Total SKS</small>
                <p id="infoTotalSKS" style="font-weight: 700; color: #0284c7;">0</p>
            </div>
            <div class="info-item">
                <small>Tahun Akademik</small>
                <p>2026 Ganjil</p>
            </div>
        </div>

        <div class="filter-section">
            <label for="periodeSelect">Periode</label>
            <select id="periodeSelect">
                <option value="2026_genap">2026 Genap</option>
                <option value="2026_ganjil">2026 Ganjil</option>
                <option value="2025_genap">2025 Genap</option>
                <option value="2025_ganjil">2025 Ganjil</option>
            </select>
        </div>

        <div class="table-container">
            <table>
                <thead>
                    <tr>
                        <th style="width: 15%;">Kode MK</th>
                        <th style="width: 45%;">Mata Kuliah</th>
                        <th style="width: 30%;">Dosen</th>
                        <th style="width: 10%; text-align: center;">SKS</th>
                    </tr>
                </thead>
                <tbody id="tableBody">
                    <tr>
                        <td colspan="4" style="text-align: center; padding: 25px; color: #888;">
                            <i class="fa-solid fa-spinner fa-spin" style="color: #0284c7; margin-right: 5px;"></i> 
                            Menghubungkan ke layanan akademik server...
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>

    </main>
</div>

<script src="{{ asset('assets/js/mahasiswa/matakuliah.js') }}"></script>
</body>
</html>