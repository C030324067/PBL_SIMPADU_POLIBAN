<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Presensi</title>
    <link rel="stylesheet" href="{{ asset('assets/css/mahasiswa/presensi.css') }}">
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
                    <h4 id="sidebarNama">Risma</h4>
                    <p id="sidebarNim">C030324006</p>
                </div>
            </div>

            <div class="profile-popup" id="profilePopup">
                <div class="popup-profile-header">
                    <div class="avatar small">
                        <img src="{{ asset('assets/images/foto.jpg') }}" alt="Foto Profile" style="width:100%;height:100%;object-fit:cover;border-radius:50%;">
                    </div>
                    <div class="profile-text-popup">
                        <h4 id="popupNama">Risma</h4>
                        <p id="popupNim">C030324006</p>
                    </div>
                </div>

                <div class="popup-academic-info">
                    <div class="academic-item">
                        <i class="fa-solid fa-graduation-cap"></i>
                        <div>
                            <small>Program Studi</small>
                            <span id="popupProdi">D3 Teknik Informatika</span>
                        </div>
                    </div>
                    <div class="academic-item">
                        <i class="fa-solid fa-book-open"></i>
                        <div>
                            <small>Semester Aktif</small>
                            <span id="popupSemester">Semester 4 (Genap)</span>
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
    </aside>

    <main class="main-content">
        
        <header class="header">
            <div class="header-left">
                <button class="toggle-btn" id="sidebarToggle"><i class="fa-solid fa-bars"></i></button>
                
                <button class="toggle-btn" id="btnKembali" onclick="window.tutupDetail()" style="display: none; background-color: #f3f4f6;">
                    <i class="fa-solid fa-arrow-left"></i>
                </button>
                
                <div id="header-utama-presensi">
                    <h2>Presensi Kuliah</h2>
                    <p>Pantau rekapitulasi kehadiran Anda per semester secara real-time.</p>
                </div>

                <div id="header-detail-presensi" style="display: none;">
                    <h2 id="detail-nama-mk">Loading...</h2>
                    <p id="detail-kelas-mk">Loading...</p>
                </div>
            </div>
        </header>

        <div id="konten-utama">
            <section class="card-container">
                <div class="card-content-header"></div>
                
                <div class="summary-presensi-container">
                    <div class="summary-presensi-grid">
                        <div class="s-presensi-item izin">
                            <div class="s-icon"><i class="fa-solid fa-envelope"></i></div>
                            <div class="s-info"><small>IZIN</small><h4 id="totalIzin">2 <span class="pertemuan">Pertemuan</span></h4></div>
                        </div>
                        <div class="s-presensi-item sakit">
                            <div class="s-icon"><i class="fa-solid fa-face-frown"></i></div>
                            <div class="s-info"><small>SAKIT</small><h4 id="totalSakit">1 <span class="pertemuan">Pertemuan</span></h4></div>
                        </div>
                        <div class="s-presensi-item alpa">
                            <div class="s-icon"><i class="fa-solid fa-user-xmark"></i></div>
                            <div class="s-info"><small>ALPHA</small><h4 id="totalAlpha">0 <span class="pertemuan">Pertemuan</span></h4></div>
                        </div>
                    </div>
                    
                    <div class="semester-filter">
                        <select disabled class="semester-readonly">
                            <option selected>Semester 4 (Genap)</option>
                        </select>
                    </div>
                </div>

                <div class="table-responsive">
                    <table>
                        <thead>
                            <tr>
                                <th style="width: 5%;">No</th>
                                <th style="width: 15%;">Kode MK</th>
                                <th style="width: 35%;">Mata Kuliah</th>
                                <th style="width: 10%; text-align: center;">Hadir</th>
                                <th style="width: 10%; text-align: center;">Izin</th>
                                <th style="width: 10%; text-align: center;">Alpha</th>
                                <th style="width: 15%; text-align: center;">Presensi</th>
                            </tr>
                        </thead>
                        <tbody></tbody>
                    </table>
                </div>
            </section>
        </div> 

        <div id="detail-mk" class="detail-container" style="display: none;">
            <hr class="detail-divider" style="margin-bottom: 25px;">

            <div class="summary-presensi-container">
                <div class="summary-presensi-grid">
                    <div class="s-presensi-item hadir">
                        <div class="s-icon"><i class="fa-solid fa-user-check"></i></div>
                        <div class="s-info">
                            <small>Hadir</small>
                            <h4><span id="val-hadir">0</span> <span class="pertemuan">Pertemuan</span></h4>
                        </div>
                    </div>
                    <div class="s-presensi-item izin">
                        <div class="s-icon"><i class="fa-regular fa-envelope"></i></div>
                        <div class="s-info">
                            <small>Izin</small>
                            <h4><span id="val-izin">0</span> <span class="pertemuan">Pertemuan</span></h4>
                        </div>
                    </div>
                    <div class="s-presensi-item sakit">
                        <div class="s-icon"><i class="fa-regular fa-face-frown"></i></div>
                        <div class="s-info">
                            <small>Sakit</small>
                            <h4><span id="val-sakit">0</span> <span class="pertemuan">Pertemuan</span></h4>
                        </div>
                    </div>
                    <div class="s-presensi-item alpa">
                        <div class="s-icon"><i class="fa-solid fa-user-xmark"></i></div>
                        <div class="s-info">
                            <small>Alpha</small>
                            <h4><span id="val-alpha">0</span> <span class="pertemuan">Pertemuan</span></h4>
                        </div>
                    </div>
                </div>
            </div>

            <div class="table-responsive" style="margin-top: 20px;">
                <table class="tabel-riwayat">
                    <thead>
                        <tr>
                            <th style="width: 12%; text-align: center;">Pertemuan</th>
                            <th style="width: 15%;">Tanggal</th>
                            <th style="width: 38%;">Materi Pembelajaran</th>
                            <th style="width: 10%;">Status</th>
                            <th style="width: 15%;">Jam</th>
                            <th style="width: 10%; text-align: center;">Materi</th>
                        </tr>
                    </thead>
                    <tbody id="tabel-body-detail"></tbody>
                </table>
            </div>
        </div> 

        <div id="form-tugas-container" class="detail-container" style="display: none;">
            <div class="tugas-grid-layout">
                <div class="tugas-card-info">
                    <span class="badge-jenis-tugas">Tugas Individu</span>
                    <h3 id="tugas-judul">Membuat CRUD Login Berbasis PHP Native</h3>
                    
                    <table class="tugas-meta-table">
                        <tr>
                            <td>Batas Waktu</td>
                            <td class="text-deadline" id="tugas-id-deadline">25 Mar 2026, 23:59 WITA</td>
                        </tr>
                        <tr>
                            <td>Sisa Waktu</td>
                            <td class="text-sisa-waktu">2 Hari 5 Jam lagi</td>
                        </tr>
                    </table>
                    
                    <hr class="tugas-divider">
                    
                    <h4>Instruksi Pengerjaan:</h4>
                    <p id="tugas-deskripsi">
                        Lanjutkan project kemarin. Buatlah fitur autentikasi login dan logout yang terhubung ke database MariaDB. Pastikan password di-hash menggunakan password_hash(). Ekspor database menjadi file .sql dan kompres folder project menjadi .zip sebelum diunggah.
                    </p>
                    
                    <a href="#" class="link-lampiran-soal">
                        <i class="fa-solid fa-file-pdf"></i> Download Lampiran Soal.pdf
                    </a>
                </div>

                <div class="tugas-card-upload">
                    <h3>Pengumpulan Tugas Anda</h3>
                    <form id="formUploadTugas" onsubmit="event.preventDefault(); alert('Tugas berhasil dikirim ke dosen!');">
                        <div class="dropzone-area-box" onclick="document.getElementById('input-file-tugas').click();">
                            <input type="file" id="input-file-tugas" style="display: none;" onchange="document.getElementById('nama-file-pilihan').innerText = this.files[0].name;">
                            <i class="fa-cloud-arrow-up fa-solid"></i>
                            <h4>Pilih berkas atau tarik ke sini</h4>
                            <p>PDF, ZIP, atau RAR (Maksimal 10MB)</p>
                            <div id="nama-file-pilihan"></div>
                        </div>

                        <div class="input-catatan-group">
                            <label>Catatan untuk Dosen (Opsional)</label>
                            <textarea placeholder="Tambahkan link gdrive jika file terlalu besar atau catatan lainnya..."></textarea>
                        </div>

                        <button type="submit" class="btn-submit-tugas">
                            <i class="fa-solid fa-paper-plane"></i> Kirim Jawaban Tugas
                        </button>
                    </form>
                </div>
            </div>
        </div>

    </main>
</div> 

<div id="absenSuccessModal" class="absen-modal-overlay">
    <div class="absen-modal-box">
        <i class="fa-solid fa-circle-check absen-modal-icon"></i>
        <h3>Presensi Berhasil</h3>
        <p>Presensi mandiri berhasil dikirim.</p>
        <button type="button" class="absen-modal-btn" onclick="tutupPopupPresensi()">Tutup</button>
    </div>
</div>

<script src="{{ asset('assets/js/mahasiswa/presensi.js') }}"></script>
</body>
</html>