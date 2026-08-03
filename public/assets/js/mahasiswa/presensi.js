/* ==========================================================================
   SIAKAD - LOGIKA HALAMAN PRESENSI MAHASISWA (INTEGRASI API TERPUSAT /me)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {
    // KONTROL UTAMA API & TOKEN LOGIN
    const BASE_URL = "https://admin4e06.vps-poliban.my.id";
    const token = localStorage.getItem('token');

    // Proteksi Halaman: Jika token tidak ditemukan, tendang balik ke login
    if (!token) {
        window.location.href = "login"; // Menyesuaikan dengan routing Laravel web.php kamu
        return;
    }

    // 1. ELEMEN DOM UTAMA
    const profileToggle = document.getElementById('profileToggle');
    const profilePopup = document.getElementById('profilePopup');
    const sidebarToggle = document.getElementById('sidebarToggle');
    const btnKembali = document.getElementById('btnKembali');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('overlay');
    const dropdownMenus = document.querySelectorAll(".menu-dropdown");

    const tabelPresensiBody = document.querySelector("#konten-utama table tbody");

    // Objek lokal untuk menyimpan riwayat pertemuan simulasi per Kode MK
    window.dbDetailPertemuan = {};

    // ==========================================================================
    // JALANKAN INSTAN: SINKRONISASI PROFIL VIA API TERPUSAT & DATA LOKAL
    // ==========================================================================
    muatProfilPresensiAPI(BASE_URL, token);
    muatDataLokalSIAKAD();

    /* ==========================================================================
        A. INTERAKSI UI & NAVIGASI (SIDEBAR, POPUP, DROPDOWN)
       ========================================================================== */
    if (profileToggle && profilePopup && overlay) {
        profileToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = profilePopup.classList.toggle('show');
            if (isOpen) overlay.classList.add('show');
            else overlay.classList.remove('show');
        });
    }

    if (sidebarToggle && sidebar) {
        sidebarToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            sidebar.classList.toggle('collapsed');
        });
    }

    dropdownMenus.forEach(menu => {
        const trigger = menu.querySelector(".menu-link");
        if (trigger) {
            trigger.addEventListener("click", function(e) {
                e.preventDefault();
                e.stopPropagation();
                dropdownMenus.forEach(item => {
                    if (item !== menu) item.classList.remove("active");
                });
                menu.classList.toggle("active");
            });
        }
    });

    document.addEventListener('click', function(e) {
        if (profilePopup && !profilePopup.contains(e.target) && !profileToggle.contains(e.target)) {
            profilePopup.classList.remove('show');
            if (overlay) overlay.classList.remove('show');
        }
    });

    /* ==========================================================================
        B. FUNGSI AJAX FETCH API - SINKRONISASI SIDEBAR & POPUP PROFILE
       ========================================================================== */
    async function muatProfilPresensiAPI(baseUrl, userToken) {
        try {
            const response = await fetch(`${baseUrl}/api/akademik/users/me`, {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${userToken}`,
                    'Accept': 'application/json',
                    'Content-Type': 'application/json'
                }
            });

            const result = await response.json();
            const user = result.data || result;

            if (response.ok && user) {
                // 1. Sinkronisasi Nama & NIM di Sidebar Utama
                const sidebarName = document.querySelector(".profile-text h4");
                const sidebarNim = document.querySelector(".profile-text p");
                if (sidebarName) sidebarName.innerText = user.name || user.nama || "Mahasiswa";
                if (sidebarNim) sidebarNim.innerText = user.nomor_identitas || user.nim || "-";

                // 2. Sinkronisasi Nama & NIM di Popup Profile Box
                const popupName = document.querySelector(".profile-text-popup h4");
                const popupNim = document.querySelector(".profile-text-popup p");
                if (popupName) popupName.innerText = user.name || user.nama || "Mahasiswa";
                if (popupNim) popupNim.innerText = user.nomor_identitas || user.nim || "-";

                // 3. Sinkronisasi Foto Profil Live (Jika ada di sidebar)
                const avatarSidebar = document.querySelector('.avatar img');
                const fotoLama = localStorage.getItem('foto_mahasiswa_live');
                if (fotoLama && avatarSidebar) {
                    avatarSidebar.src = fotoLama;
                }
            }
        } catch (error) {
            console.error("Gagal memuat profil halaman presensi dari API /me:", error);
        }
    }

    /* ==========================================================================
        C. GENERATE DATA DUMMY LOKAL (TABEL UTAMA & HITUNG REKAP OTOMATIS)
       ========================================================================== */
    function muatDataLokalSIAKAD() {
        const listMataKuliahDummy = [
            { kode: "TI301", nama: "Pemrograman Web Berbasis Framework" },
            { kode: "TI302", nama: "Basis Data Lanjut (PostgreSQL)" },
            { kode: "TI303", nama: "Keamanan Jaringan Komputer" },
            { kode: "TI304", nama: "Desain Pengalaman Pengguna (UI/UX)" },
            { kode: "TI305", nama: "Kecerdasan Buatan (Artificial Intelligence)" }
        ];

        let htmlRows = "";
        let globalIzin = 0;
        let globalSakit = 0;
        let globalAlpha = 0;

        listMataKuliahDummy.forEach((mk, index) => {
            const kodeMK = mk.kode;
            const namaMK = mk.nama;
            
            const statusSudahAbsen = localStorage.getItem(`absen_sukses_${kodeMK}`);

            let hadir = 14; 
            let izin = index === 1 ? 2 : 0;  
            let sakit = index === 2 ? 1 : 0; 
            let alpha = 0;

            if (statusSudahAbsen) {
                if (statusSudahAbsen === "hadir") hadir += 1;
                if (statusSudahAbsen === "izin") izin += 1;
                if (statusSudahAbsen === "sakit") sakit += 1;
                if (statusSudahAbsen === "alpha") alpha += 1;
            }

            globalIzin += izin;
            globalSakit += sakit;
            globalAlpha += alpha;

            window.dbDetailPertemuan[kodeMK] = {
                nama: namaMK,
                kelas: "TI 3E",
                ringkasan: { hadir, izin, sakit, alpha },
                riwayat: [
                    { pertemuan: 1, tanggal: "02 Mar 2026", materi: `Pengenalan Dasar & Silabus ${namaMK}`, status: "Hadir", jam: "08:00 - 10:30" },
                    { pertemuan: 2, tanggal: "09 Mar 2026", materi: "Implementasi Studi Kasus & Praktek Tahap I", status: index === 1 ? "Izin" : "Hadir", jam: index === 1 ? "--:-- (Surat Terlampir)" : "08:01 - 10:30" },
                    { pertemuan: 3, tanggal: "16 Mar 2026", materi: "Tinjauan Teori Tambahan & Pemecahan Masalah", status: index === 2 ? "Sakit" : "Hadir", jam: index === 2 ? "--:-- (Surat Dokter)" : "07:58 - 10:30" },
                    { pertemuan: 4, tanggal: "23 Mar 2026", materi: "Evaluasi Pembelajaran Tengah Blok", status: "Hadir", jam: "08:00 - 10:30" }
                ]
            };

            if (statusSudahAbsen) {
                const statusKapitalRiwayat = statusSudahAbsen.charAt(0).toUpperCase() + statusSudahAbsen.slice(1);
                let jamSimulasi = "08:00 - 10:30";
                if (statusSudahAbsen === "izin") jamSimulasi = "--:-- (Surat Terlampir)";
                if (statusSudahAbsen === "sakit") jamSimulasi = "--:-- (Surat Dokter)";
                if (statusSudahAbsen === "alpha") jamSimulasi = "--:-- (Tanpa Keterangan)";

                window.dbDetailPertemuan[kodeMK].riwayat.push({
                    pertemuan: 5,
                    tanggal: "30 Mar 2026",
                    materi: "Presentasi Projek Kelompok & Diskusi Interaktif (Absen Mandiri)",
                    status: statusKapitalRiwayat,
                    jam: jamSimulasi
                });
            }

            let aksiPresensiHtml = "";
            if (statusSudahAbsen) {
                const statusKapital = statusSudahAbsen.charAt(0).toUpperCase() + statusSudahAbsen.slice(1);
                
                let warnaBadge = "#16a34a"; 
                if (statusSudahAbsen === "izin" || statusSudahAbsen === "sakit") warnaBadge = "#eab308"; 
                if (statusSudahAbsen === "alpha") warnaBadge = "#dc2626"; 

                aksiPresensiHtml = `
                    <div class="presensi-action-box locked" style="background: #f8fafc; border: 1px dashed #cbd5e1; padding: 6px 12px; border-radius: 8px;">
                        <span style="color: ${warnaBadge}; font-weight: 700; font-size: 13px;">
                            <i class="fa-solid fa-circle-check"></i> ${statusKapital} (Terkunci)
                        </span>
                    </div>`;
            } else if (index === 0 || index === 1) { 
                aksiPresensiHtml = `
                    <div class="presensi-action-box">
                        <form class="form-presensi-mandiri" onsubmit="submitPresensi(event, this)">
                            <select class="select-presensi">
                                <option value="">- Pilih Kehadiran -</option>
                                <option value="hadir">Hadir</option>
                                <option value="izin">Izin</option>
                                <option value="sakit">Sakit</option>
                                <option value="alpha">Alpha</option>
                            </select>
                            <button type="submit" class="btn-submit-presensi">
                                <i class="fa-solid fa-paper-plane"></i>
                            </button>
                        </form>
                    </div>`;
            } else {
                aksiPresensiHtml = `<div class="presensi-action-box locked"><span class="msg-locked" style="color: #64748b; font-size: 13px;"><i class="fa-solid fa-lock"></i> Absen Belum Terbuka</span></div>`;
            }

            htmlRows += `
                <tr>
                    <td style="text-align: center;">${index + 1}</td>
                    <td style="font-family: monospace; font-weight: 600; color:#475569;">${kodeMK}</td>
                    <td>
                        <a href="#" onclick="window.bukaDetail('${kodeMK}'); return false;" style="color: #0056b3; font-weight: 600; text-decoration: none;">
                            ${namaMK}
                        </a>
                    </td>
                    <td style="text-align: center; color: #16a34a; font-weight: 600;">${hadir}</td>
                    <td style="text-align: center; font-weight: 600;">${izin}</td>
                    <td style="text-align: center; font-weight: 600;">${alpha}</td>
                    <td style="text-align: center;"><div class="kolom-aksi-presensi-utama">${aksiPresensiHtml}</div></td>
                </tr>
            `;
        });

        if (tabelPresensiBody) tabelPresensiBody.innerHTML = htmlRows;

        if (document.getElementById('totalIzin')) document.getElementById('totalIzin').innerHTML = `${globalIzin} <span class="pertemuan">Pertemuan</span>`;
        if (document.getElementById('totalSakit')) document.getElementById('totalSakit').innerHTML = `${globalSakit} <span class="pertemuan">Pertemuan</span>`;
        if (document.getElementById('totalAlpha')) document.getElementById('totalAlpha').innerHTML = `${globalAlpha} <span class="pertemuan">Pertemuan</span>`;
    }
});

/* ==========================================================================
    D. FUNGSI PANEL HISTORI DETAIL (OTOMATIS MENAMPILKAN PERTEMUAN BARU)
   ========================================================================== */
window.bukaDetail = function (kodeMK) {
    const dataMK = window.dbDetailPertemuan[kodeMK];
    if (!dataMK) return;

    const kUtama = document.getElementById('konten-utama'); 
    if (kUtama) kUtama.style.setProperty('display', 'none', 'important');
    
    const tUtamaContainer = document.getElementById('tabel-utama-container');
    if (tUtamaContainer) tUtamaContainer.style.setProperty('display', 'none', 'important');

    const formTugas = document.getElementById('form-tugas-container');
    if (formTugas) formTugas.style.setProperty('display', 'none', 'important');

    const judulDetail = document.getElementById('detail-nama-mk');
    const deskripsiDetail = document.getElementById('detail-kelas-mk');
    if (judulDetail) judulDetail.innerText = dataMK.nama;
    if (deskripsiDetail) deskripsiDetail.innerText = `Berikut adalah histori riwayat kehadiran tatap muka Anda pada kode matakuliah ${kodeMK}.`;

    if (document.getElementById('val-hadir')) document.getElementById('val-hadir').innerText = dataMK.ringkasan.hadir;
    if (document.getElementById('val-izin')) document.getElementById('val-izin').innerText = dataMK.ringkasan.izin;
    if (document.getElementById('val-sakit')) document.getElementById('val-sakit').innerText = dataMK.ringkasan.sakit;
    if (document.getElementById('val-alpha')) document.getElementById('val-alpha').innerText = dataMK.ringkasan.alpha;

    const tbodyDetail = document.getElementById('tabel-body-detail');
    if (tbodyDetail) {
        tbodyDetail.innerHTML = ""; 
        dataMK.riwayat.forEach(item => {
            let badgeStyle = "background-color: #e2e8f0; color: #475569;";
            if (item.status === "Hadir") badgeStyle = "background-color: #dcfce7; color: #15803d; font-weight:600;";
            if (item.status === "Izin" || item.status === "Sakit") badgeStyle = "background-color: #fef9c3; color: #a16207;";
            if (item.status === "Alpha") badgeStyle = "background-color: #fee2e2; color: #b91c1c; font-weight:600;";

            let kontenKolomMateri = `
                <div style="display: flex; align-items: center; justify-content: center; gap: 8px;">
                    <span onclick="alert('Berhasil mengunduh materi kuliah untuk ${item.materi}!'); return false;" 
                          class="badge-tabel-materi" title="Klik untuk unduh materi pertemuan">
                        <i class="fa-solid fa-cloud-arrow-down"></i> Materi
                    </span>
                    <span onclick="window.bukaFormTugas(${item.pertemuan})" class="badge-tabel-tugas" style="cursor: pointer;" title="Klik untuk kumpul tugas">
                        <i class="fa-solid fa-pen-to-square"></i> Tugas
                    </span>
                </div>`;

            tbodyDetail.innerHTML += `
                <tr>
                    <td style="text-align: center; font-weight: 600;">Pertemuan ${item.pertemuan}</td>
                    <td>${item.tanggal}</td>
                    <td style="color: #334155;">${item.materi}</td>
                    <td><span style="padding: 4px 10px; border-radius: 6px; font-size: 12px; ${badgeStyle}">${item.status}</span></td>
                    <td style="font-family: monospace; color: #64748b;">${item.jam}</td>
                    <td>${kontenKolomMateri}</td>
                </tr>`;
        });
    }

    const hUtama = document.getElementById('header-utama-presensi');
    const hDetail = document.getElementById('header-detail-presensi');
    if (hUtama) hUtama.style.setProperty('display', 'none', 'important');
    if (hDetail) hDetail.style.setProperty('display', 'block', 'important');

    const dMkContainer = document.getElementById('detail-mk');
    const sToggle = document.getElementById('sidebarToggle');
    const bKembali = document.getElementById('btnKembali');

    if (dMkContainer) dMkContainer.style.setProperty('display', 'block', 'important');
    if (sToggle) sToggle.style.display = 'none';
    if (bKembali) bKembali.style.display = 'inline-block';
};

window.tutupDetail = function () {
    const formTugas = document.getElementById('form-tugas-container');
    const dMkContainer = document.getElementById('detail-mk');

    if (formTugas && formTugas.style.display === 'block') {
        formTugas.style.setProperty('display', 'none', 'important');
        if (dMkContainer) dMkContainer.style.setProperty('display', 'block', 'important');
        return;
    }

    const hUtama = document.getElementById('header-utama-presensi');
    const hDetail = document.getElementById('header-detail-presensi');
    if (hUtama) hUtama.style.setProperty('display', 'block', 'important');
    if (hDetail) hDetail.style.setProperty('display', 'none', 'important');

    const kUtama = document.getElementById('konten-utama');
    const sToggle = document.getElementById('sidebarToggle');
    const bKembali = document.getElementById('btnKembali');

    if (kUtama) kUtama.style.setProperty('display', 'block', 'important');
    if (dMkContainer) dMkContainer.style.setProperty('display', 'none', 'important'); 
    if (sToggle) sToggle.style.display = 'inline-block';
    if (bKembali) bKembali.style.display = 'none';
};

/* ==========================================================================
    E. PANEL FORM PENGUMPULAN TUGAS 
   ========================================================================== */
window.bukaFormTugas = function (pertemuanKe) {
    const dMkContainer = document.getElementById('detail-mk');
    if (dMkContainer) dMkContainer.style.setProperty('display', 'none', 'important');

    const kUtama = document.getElementById('konten-utama');
    if (kUtama) kUtama.style.setProperty('display', 'none', 'important');

    const formTugas = document.getElementById('form-tugas-container');
    if (formTugas) formTugas.style.setProperty('display', 'block', 'important');
    
    document.getElementById('tugas-judul').innerText = `Tugas Pertemuan ${pertemuanKe}: Membuat CRUD Login Berbasis PHP Native`;
};

/* ==========================================================================
    F. LOGIKA POPUP MODAL PRESENSI BERHASIL
   ========================================================================== */
window.submitPresensi = function (event, formElement) {
    event.preventDefault(); 

    const selectOpsi = formElement.querySelector('.select-presensi');
    if (!selectOpsi || selectOpsi.value === "") {
        alert("Silakan pilih status kehadiran terlebih dahulu (Hadir/Izin/Sakit/Alpha)!");
        return;
    }

    const barisTr = formElement.closest('tr');
    const kodeMK = barisTr.querySelector('td:nth-child(2)').innerText.trim();
    const statusTerpilih = selectOpsi.value;

    localStorage.setItem(`absen_sukses_${kodeMK}`, statusTerpilih);

    const modalSuccess = document.getElementById('absenSuccessModal');
    if (modalSuccess) {
        modalSuccess.classList.add('modal-show'); 
        const overlay = document.getElementById('overlay');
        if (overlay) overlay.classList.add('show');
    }
};

window.tutupPopupPresensi = function () {
    const modalSuccess = document.getElementById('absenSuccessModal');
    if (modalSuccess) {
        modalSuccess.classList.remove('modal-show');
    }

    const overlay = document.getElementById('overlay');
    if (overlay) overlay.classList.remove('show');

    window.location.reload();
};