<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SIMPADU POLIBAN - Detail Mahasiswa</title>
    <link rel="stylesheet" href="{{ asset('assets/css/mahasiswa/data-mahasiswa.css') }}">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
    <style>
        /* Gaya tambahan opsional agar input mode edit terlihat rapi */
        .edit-mode input, .edit-mode select {
            width: 100%;
            padding: 6px 10px;
            border: 1px solid #ccc;
            border-radius: 6px;
            font-family: 'Manrope', sans-serif;
            font-size: 14px;
            box-sizing: border-box;
            margin-top: 4px;
        }
        .btn-success {
            background-color: #28a745 !important;
            color: white !important;
        }
    </style>
</head>
<body>

<div class="overlay" id="overlay"></div>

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
                <li>
                    <a href="{{ url('/dashboard-mahasiswa') }}">
                        <i class="fa-solid fa-house"></i>
                        <span>Beranda</span>
                    </a>
                </li>
                <li class="active">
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

    <div class="content-header">

        <div class="title-wrapper">

            <button id="sidebarToggle" class="sidebar-toggle">
                <i class="fa-solid fa-bars"></i>
            </button>

            <div class="title-area">
                <h1>Data Mahasiswa</h1>
                <p class="subtitle">
                    Informasi profil dan data akademik mahasiswa
                </p>
            </div>

        </div>

    </div>

    <div class="scrollable-content">
            <div class="data-card">
                <div class="card-body">
                    <div class="profile-section">
                    <form action="#" method="POST" enctype="multipart/form-data">
                        @csrf
                        @method('PUT') <div class="photo-box" style="cursor: pointer;">
                            <img id="fotoMahasiswa" src="{{ asset('assets/images/foto.jpg') }}" alt="Foto">
                            
                            <input type="file" id="inputFileFoto" name="foto" accept="image/jpeg, image/png" style="display: none;">
                            
                            <div class="photo-label">Ganti Foto (1 MB)</div>
                        </div>
                    </form>
                        <div class="tab-navigation-container" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; width: 100%;">
                            <div class="tab-buttons" style="display: flex; gap: 10px;">
                                <button class="tab-btn active" id="btnBiodata" style="background-color: #1a68bc; color: white; border: none; padding: 10px 24px; border-radius: 12px; font-weight: 600; cursor: pointer;">
                                    Biodata
                                </button>
                            </div>
                            <div class="header-actions">
                                <button class="btn btn-warning" id="editBtn" onclick="toggleEditMode()"><i class="fa-solid fa-pen"></i> Edit</button>
                            </div>
                        </div>
                    </div>
                    <div class="info-grid">
                        <div class="grid-col">
                            <div class="entry"><span class="label">NIM</span><span class="val blue">C030324006</span></div>
                            <div class="entry"><span class="label">Nama Mahasiswa</span><span class="val blue">Risma</span></div>
                            <div class="entry"><span class="label">Program Studi</span><span class="val blue">D3 - Teknik Informatika</span></div>
                            <div class="entry"><span class="label">Tahun Masuk</span><span class="val">2024 Ganjil</span></div>
                        </div>
                        <div class="grid-col">
                            <div class="entry"><span class="label">Tahun Kurikulum</span><span class="val">2020</span></div>
                            <div class="entry"><span class="label">Kelas</span><span class="val">Kelas E</span></div>
                            <div class="entry"><span class="label">Kebutuhan Khusus</span><span class="val">Tidak</span></div>
                            <div class="entry"><span class="label">Status Mahasiswa</span><span class="val">Aktif</span></div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="tabs-bar">
                <button class="tab active" onclick="openTab(event, 'umum')">Informasi Umum</button>
                <button class="tab" onclick="openTab(event, 'domisili')">Domisili</button>
                <button class="tab" onclick="openTab(event, 'orangtua')">Orang Tua</button>
                <button class="tab" onclick="openTab(event, 'sekolah')">Sekolah</button>
            </div>

            <div class="detail-card">
                <div id="umum" class="tab-content" style="display: block;">
                    <div class="section-container">
                        <div class="detail-grid">
                            <div>
                                <h2 class="section-title">Umum</h2>
                                <div class="entry">
                                    <span class="label">Jenis Kelamin</span>
                                    <span class="val text-mode">Perempuan</span>
                                    <div class="edit-mode" style="display: none;">
                                        <select class="form-input">
                                            <option value="Laki-laki">Laki-laki</option>
                                            <option value="Perempuan" selected>Perempuan</option>
                                        </select>
                                    </div>
                                </div>
                                <div class="entry">
                                    <span class="label">Tempat Lahir</span>
                                    <span class="val text-mode">Kandangan</span>
                                    <div class="edit-mode" style="display: none;">
                                        <input type="text" class="form-input" value="Tabalong">
                                    </div>
                                </div>
                                <div class="entry">
                                    <span class="label">Agama</span>
                                    <span class="val text-mode">Islam</span>
                                    <div class="edit-mode" style="display: none;">
                                        <input type="text" class="form-input" value="Islam">
                                    </div>
                                </div>
                                <div class="entry">
                                    <span class="label">Berat Badan (Kg)</span>
                                    <span class="val text-mode">55</span>
                                    <div class="edit-mode" style="display: none;">
                                        <input type="number" class="form-input" value="55">
                                    </div>
                                </div>
                                <div class="entry">
                                    <span class="label">Tinggi Badan (cm)</span>
                                    <span class="val text-mode">165</span>
                                    <div class="edit-mode" style="display: none;">
                                        <input type="number" class="form-input" value="165">
                                    </div>
                                </div>
                                <div class="entry">
                                    <span class="label">Golongan Darah</span>
                                    <span class="val text-mode">A</span>
                                    <div class="edit-mode" style="display: none;">
                                        <input type="text" class="form-input" value="A">
                                    </div>
                                </div>
                                <div class="entry">
                                    <span class="label">Transportasi</span>
                                    <span class="val text-mode">Motor</span>
                                    <div class="edit-mode" style="display: none;">
                                        <input type="text" class="form-input" value="Sepeda">
                                    </div>
                                </div>
                                
                                <h2 class="section-title mt-30">Kontak</h2>
                        <div class="entry">
                                <span class="label">No. Telepon</span>
                                <span class="val text-mode">+62 853-9201-2253</span>

                                <div class="edit-mode" style="display: none;">
                                    <input
                                        type="tel"
                                        class="form-input"
                                        value="085392012253"
                                        maxlength="13"
                                        pattern="[0-9]{10,13}"
                                        oninput="this.value=this.value.replace(/[^0-9]/g,'').slice(0,13)"
                                    >
                                </div>
                            </div>

                                <div class="entry">
                                    <span class="label">Email </span>
                                    <span class="val text-mode">c030324006@mahasiswa.poliban.ac.id</span>
                                    <div class="edit-mode" style="display: none;">
                                        <input type="email" class="form-input" value="c030324067@mahasiswa.poliban.ac.id">
                                    </div>
                                </div>
                            </div>
                            
                            <div>
                               <h2 class="section-title">Administrasi</h2>

                        <div class="entry">
                            <span class="label">Kewarganegaraan</span>
                            <span class="val text-mode">Indonesia</span>
                            <div class="edit-mode" style="display:none;">
                                <input type="text" class="form-input" value="Indonesia">
                            </div>
                        </div>

                        <div class="entry">
                            <span class="label">NIK / No. KTP</span>

                            <span class="val text-mode">
                                6309074702929732
                            </span>

                            <div class="edit-mode" style="display:none;">
                                <input
                                    type="text"
                                    class="form-input"
                                    value="6309074702060002"
                                    maxlength="16"
                                    pattern="[0-9]{16}"
                                    placeholder="Masukkan 16 digit NIK"
                                    oninput="this.value=this.value.replace(/[^0-9]/g,'').slice(0,16)"
                                >
                            </div>
                        </div>

                      <div class="entry">
                                <span class="label">No. KK</span>

                                <span class="val text-mode">
                                    6309071906732807
                                </span>

                                <div class="edit-mode" style="display:none;">
                                    <input
                                        type="text"
                                        class="form-input"
                                        value="6309071906070007"
                                        maxlength="16"
                                        pattern="[0-9]{16}"
                                        placeholder="Masukkan 16 digit No. KK"
                                        oninput="this.value=this.value.replace(/[^0-9]/g,'').slice(0,16)"
                                    >
                                </div>
                            </div>

                        <div class="entry">
                            <span class="label">Beasiswa</span>
                            <span class="val text-mode">Kip</span>
                            <div class="edit-mode" style="display:none;">
                                <input type="text" class="form-input" value="-">
                            </div>
                        </div>

                        <div class="entry">
                            <span class="label">Status Nikah</span>
                            <span class="val text-mode">Lajang</span>
                            <div class="edit-mode" style="display:none;">
                                <input type="text" class="form-input" value="Lajang">
                            </div>
                        </div>

                        <h2 class="section-title mt-30">Pekerjaan</h2>

                        <div class="entry">
                            <span class="label">Pekerjaan</span>
                            <span class="val text-mode">Tidak Bekerja</span>
                            <div class="edit-mode" style="display:none;">
                                <input type="text" class="form-input" value="Tidak Bekerja">
                            </div>
                        </div>

                        <div class="entry">
                            <span class="label">Instansi Pekerjaan</span>
                            <span class="val text-mode">-</span>
                            <div class="edit-mode" style="display:none;">
                                <input type="text" class="form-input" value="-">
                            </div>
                        </div>

                                    </div>
                                </div>
                            </div>
                        </div>

                <div id="domisili" class="tab-content" style="display:none;">
                    <div class="detail-grid">
                        <div class="info-column">
                            <h3 class="section-title">KTP</h3>
                            <div class="entry">
                                <span class="label">Alamat</span>
                                <span class="val text-mode">DESA RIBANG RT 06 RW 03 KECAMATAN MUARA UYA KABUPATEN TABALONG PROVINSI KALIMANTAN SELATAN</span>
                                <div class="edit-mode" style="display: none;"><input type="text" class="form-input" value="DESA RIBANG RT 06 RW 03 KECAMATAN MUARA UYA KABUPATEN TABALONG PROVINSI KALIMANTAN SELATAN"></div>
                            </div>
                            <div class="entry">
                                <span class="label">RT</span>
                                <span class="val text-mode">06</span>
                                <div class="edit-mode" style="display: none;"><input type="text" class="form-input" value="06"></div>
                            </div>
                            <div class="entry">
                                <span class="label">RW</span>
                                <span class="val text-mode">03</span>
                                <div class="edit-mode" style="display: none;"><input type="text" class="form-input" value="03"></div>
                            </div>

                            <div class="entry">
                                <span class="label">Provinsi</span>
                                <div class="edit-mode" style="display:none;">

                                <select class="form-input" id="provinsiSelect">
                                    <option value="">
                                        Pilih Provinsi
                                    </option>
                                </select>

                            </div>
                            </div>
                          
                        <div class="entry">
                            <span class="label">Kota</span>
                            <div class="edit-mode" style="display:none;">
                                <select class="form-input" id="kotaSelect">
                                    <option value="">
                                        Pilih Kota
                                    </option>
                                </select>
                            </div>
                        </div>
                        </div>
                        <div class="info-column">
                            <h3 class="section-title">Domisili</h3>
                            <div class="entry"><span class="label">Domisili sama dengan KTP</span><span class="val red-x">✘</span></div>
                            <div class="entry">
                                <span class="label">Alamat</span>
                                <span class="val text-mode">Desa Ribang Rt 006 Rw 003 Kecamatan Muara Uya Kabupaten Tabalong</span>
                                <div class="edit-mode" style="display: none;"><input type="text" class="form-input" value="Desa Ribang Rt 006 Rw 003 Kecamatan Muara Uya Kabupaten Tabalong"></div>
                            </div>
                            <div class="entry">
                                <span class="label">RT</span>
                                <span class="val text-mode">06</span>
                                <div class="edit-mode" style="display: none;"><input type="text" class="form-input" value="06"></div>
                            </div>
                            <div class="entry">
                                <span class="label">RW</span>
                                <span class="val text-mode">03</span>
                                <div class="edit-mode" style="display: none;"><input type="text" class="form-input" value="03"></div>
                            </div>
                            <div class="entry">
                                <span class="label">Provinsi</span>
                               <div class="edit-mode" style="display:none;">

                                <select class="form-input" id="provinsiSelect">
                                    <option value="">
                                        Pilih Provinsi
                                    </option>
                                </select>

                            </div>
                            </div>

                            <div class="entry">
                                <span class="label">Kabupaten</span>
                                <div class="edit-mode" style="display:none;">
                                <select class="form-input" id="kabupatenSelect">
                                    <option value="">
                                        Pilih Kabupaten
                                    </option>
                                </select>

                            </div>
                            </div>
                            <div class="entry">
                                <span class="label">Status Tinggal</span>
                                <span class="val text-mode">Rumah Orang Tua</span>
                                <div class="edit-mode" style="display: none;"><input type="text" class="form-input" value="Rumah Orang Tua"></div>
                            </div>
                        </div>
                    </div>
                </div>

                <div id="orangtua" class="tab-content" style="display:none;">
                    <div class="detail-grid">
                        <div class="info-column">
                            <h2 class="section-title">Biodata Ayah</h2>
                            <div class="entry">
                                <span class="label">Nama Lengkap</span>
                                <span class="val text-mode">Sulaiman</span>
                                <div class="edit-mode" style="display: none;"><input type="text" class="form-input" value="Sulaiman"></div>
                            </div>
                                <div class="entry">
                                    <span class="label">NIK</span>
                                    <span class="val text-mode">-</span>

                                    <div class="edit-mode" style="display:none;">
                                        <input
                                            type="text"
                                            class="form-input"
                                            value=""
                                            maxlength="16"
                                            pattern="[0-9]{16}"
                                            placeholder="Masukkan 16 digit NIK"
                                            oninput="this.value=this.value.replace(/[^0-9]/g,'').slice(0,16)"
                                        >
                                    </div>
                                </div>
                            <div class="entry">
                                <span class="label">Tanggal Lahir</span>
                                <span class="val text-mode">24 September 1973</span>
                                <div class="edit-mode" style="display: none;"><input type="text" class="form-input" value="24 September 1973"></div>
                            </div>
                            <div class="entry">
                                <span class="label">Status Hidup</span>
                                <span class="val text-mode">Hidup</span>
                                <div class="edit-mode" style="display: none;"><input type="text" class="form-input" value="Hidup"></div>
                            </div>
                            <div class="entry">
                                <span class="label">Status Kekerabatan</span>
                                <span class="val text-mode">Kandung</span>
                                <div class="edit-mode" style="display: none;"><input type="text" class="form-input" value="Kandung"></div>
                            </div>
                            <div class="entry">
                                <span class="label">Pendidikan Terakhir</span>
                                <span class="val text-mode">S1 Teknik Elektro</span>
                                <div class="edit-mode" style="display: none;"><input type="text" class="form-input" value="S1 Teknik Elektro"></div>
                            </div>
                            <div class="entry">
                                <span class="label">Pekerjaan</span>
                                <span class="val text-mode">Bekerja</span>
                                <div class="edit-mode" style="display: none;"><input type="text" class="form-input" value="Bekerja"></div>
                            </div>
                            <div class="entry">
                                 <span class="label">Penghasilan</span>
                                 <div class="edit-mode" style="display: none;">
                                <select class="form-input">
                                    <option>Kurang dari sama dengan 1.000.000</option>
                                    <option>1.000.000-2.000.000</option>
                                    <option>2.000.000-4.000.000</option>
                                    <option>4.000.000-6.000.000</option>
                                    <option>Lebih dari 6.000.000</option>
                                </select>
                            </div>
                            </div>
                            <div class="entry">
                                <span class="label">Alamat</span>
                                <span class="val text-mode">DESA RIBANG RT 06 RW 03 KECAMATAN MUARA UYA KABUPATEN TABALONG PROVINSI KALIMANTAN SELATAN</span>
                                <div class="edit-mode" style="display: none;"><input type="text" class="form-input" value="DESA RIBANG RT 06 RW 03 KECAMATAN MUARA UYA KABUPATEN TABALONG PROVINSI KALIMANTAN SELATAN"></div>
                            </div>
                        <div class="entry">
                            <span class="label">No. Telepon</span>
                            <span class="val text-mode">+62 853-9201-2253</span>

                            <div class="edit-mode" style="display: none;">
                                <input
                                    type="tel"
                                    class="form-input"
                                    value="085392012253"
                                    maxlength="13"
                                    pattern="[0-9]{10,13}"
                                    oninput="this.value=this.value.replace(/[^0-9]/g,'').slice(0,13)"
                                >
                            </div>
                        </div>
                            <div class="entry">
                                <span class="label">Email</span>
                                <span class="val text-mode">-</span>
                                <div class="edit-mode" style="display: none;"><input type="text" class="form-input" value="-"></div>
                            </div>
                        </div>

                        <div class="info-column">
                            <h2 class="section-title">Biodata Ibu</h2>
                            <div class="entry">
                                <span class="label">Nama Lengkap</span>
                                <span class="val text-mode">Sulaiha</span>
                                <div class="edit-mode" style="display: none;"><input type="text" class="form-input" value="Sulaiha"></div>
                            </div>
                            <div class="entry">
                                <span class="label">NIK</span>
                                <span class="val text-mode">-</span>

                                <div class="edit-mode" style="display:none;">
                                    <input
                                        type="text"
                                        id="nikInput"
                                        class="form-input"
                                        maxlength="16"
                                        placeholder="Masukkan 16 digit NIK"
                                    >
                                </div>
                            </div>
                            <div class="entry">
                                <span class="label">Tanggal Lahir</span>
                                <span class="val text-mode">2 November 1977</span>
                                <div class="edit-mode" style="display: none;"><input type="text" class="form-input" value="2 November 1977"></div>
                            </div>
                            <div class="entry">
                                <span class="label">Status Hidup</span>
                                <span class="val text-mode">Hidup</span>
                                <div class="edit-mode" style="display: none;"><input type="text" class="form-input" value="Hidup"></div>
                            </div>
                            <div class="entry">
                                <span class="label">Status Kekerabatan</span>
                                <span class="val text-mode">Kandung</span>
                                <div class="edit-mode" style="display: none;"><input type="text" class="form-input" value="Kandung"></div>
                            </div>
                            <div class="entry">
                                <span class="label">Pendidikan Terakhir</span>
                                <span class="val text-mode">S1 Teknik Elektro</span>
                                <div class="edit-mode" style="display: none;"><input type="text" class="form-input" value="S1 Teknik Elektro"></div>
                            </div>
                            <div class="entry">
                                <span class="label">Pekerjaan</span>
                                <span class="val text-mode">Bekerja</span>
                                <div class="edit-mode" style="display: none;"><input type="text" class="form-input" value="Bekerja"></div>
                            </div>

                             <div class="entry">
                                 <span class="label">Penghasilan</span>
                                 <div class="edit-mode" style="display: none;">
                                <select class="form-input">
                                    <option>Kurang dari sama dengan 1.000.000</option>
                                    <option>1.000.000-2.000.000</option>
                                    <option>2.000.000-4.000.000</option>
                                    <option>4.000.000-6.000.000</option>
                                    <option>Lebih dari 6.000.000</option>
                                </select>
                            </div>
                            </div>
                            <div class="entry">
                                <span class="label">Alamat</span>
                                <span class="val text-mode">DESA RIBANG RT 06 RW 03 KECAMATAN MUARA UYA KABUPATEN TABALONG PROVINSI KALIMANTAN SELATAN</span>
                                <div class="edit-mode" style="display: none;"><input type="text" class="form-input" value="DESA RIBANG RT 06 RW 03 KECAMATAN MUARA UYA KABUPATEN TABALONG PROVINSI KALIMANTAN SELATAN"></div>
                            </div>
                            <div class="entry">
                                <span class="label">No. Telepon</span>
                                <span class="val text-mode">+62 853-9201-2253</span>

                                <div class="edit-mode" style="display: none;">
                                    <input
                                        type="tel"
                                        class="form-input"
                                        value="085392012253"
                                        maxlength="13"
                                        pattern="[0-9]{10,13}"
                                        oninput="this.value=this.value.replace(/[^0-9]/g,'').slice(0,13)"
                                    >
                                </div>
                            </div>
                            <div class="entry">
                                <span class="label">Email</span>
                                <span class="val text-mode">-</span>
                                <div class="edit-mode" style="display: none;"><input type="text" class="form-input" value="-"></div>
                            </div>
                        </div>
                    </div>
                </div>

                <div id="sekolah" class="tab-content" style="display:none;">
                    <div class="detail-grid">
                        <div class="info-column">
                            <h2 class="section-title">Data Sekolah</h2>
                            <div class="entry">
                            <span class="label">Pendidikan Asal</span>

                            <span class="val text-mode">SMA</span>

                            <div class="edit-mode" style="display: none;">
                                <select class="form-input">
                                    <option value="SMA" selected>SMA</option>
                                    <option value="SMK">SMK</option>
                                    <option value="MA">MA</option>
                                    <option value="MAN">MAN</option>
                                </select>
                            </div>
                        </div>
                            <div class="entry">
                                <span class="label">Provinsi Sekolah</span>

                                <span class="val text-mode">KALIMANTAN SELATAN</span>

                                <div class="edit-mode" style="display: none;">
                                    <select
                                        id="provinsiSekolah"
                                        class="form-input">
                                        <option value="">Memuat data...</option>
                                    </select>
                                </div>
                            </div>
                            <div class="entry">
                                <span class="label">Kota Sekolah</span>

                                <span class="val text-mode">-</span>

                                <div class="edit-mode" style="display: none;">
                                    <select
                                        id="kotaSekolah"
                                        class="form-input">

                                        <option value="">
                                            Pilih Kabupaten/Kota
                                        </option>

                                    </select>
                                </div>
                            </div>
                            <div class="entry">
                                <span class="label">Nama Sekolah</span>
                                <span class="val text-mode">30303027 - SMAN 2 TANJUNG</span>
                                <div class="edit-mode" style="display: none;"><input type="text" class="form-input" value="30303027 - SMAN 2 TANJUNG"></div>
                            </div>
                            <div class="entry">
                                <span class="label">Alamat Sekolah</span>
                                <span class="val text-mode">Jln PHM Noor, Mabuun Kecamatan Tanjung Kabupaten Tabalong Kalimantan Selatan, 71571</span>
                                <div class="edit-mode" style="display: none;"><input type="text" class="form-input" value="Jln PHM Noor, Mabuun Kecamatan Tanjung Kabupaten Tabalong Kalimantan Selatan, 71571"></div>
                            </div>
<div class="entry">
                                <span class="label">No. Telepon</span>
                                <span class="val text-mode">+62 853-9201-2253</span>

                                <div class="edit-mode" style="display: none;">
                                    <input
                                        type="tel"
                                        class="form-input"
                                        value="085392012253"
                                        maxlength="13"
                                        pattern="[0-9]{10,13}"
                                        oninput="this.value=this.value.replace(/[^0-9]/g,'').slice(0,13)"
                                    >
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    </main>
</div>

<div id="successPopup" class="success-popup">
    <i class="fa-solid fa-circle-check"></i>
    <span>Data berhasil diperbarui!</span>
</div>

 <script defer src="{{ asset('assets/js/mahasiswa/data-mahasiswa.js') }}"></script>
</body>
</html>