document.addEventListener("DOMContentLoaded", function () {
    const BASE_URL = "https://admin4e06.vps-poliban.my.id";
    const token = localStorage.getItem('token');
    const FIXED_NIM = "C007610001"; // NIM dikunci sesuai permintaan

    // ==========================================
    // 0. PROTEKSI LOGIN UTAMA
    // ==========================================

        if (!token) {
            window.location.href = "/login";
            return;
        }

    // ==========================================
    // 1. SIDEBAR TOGGLE
    // ==========================================
    const sidebarToggle = document.getElementById("sidebarToggle");
    const sidebar = document.querySelector(".sidebar");
    const mainContent = document.querySelector(".main-content");

    if (sidebarToggle && sidebar && mainContent) {
        sidebarToggle.addEventListener("click", function () {
            sidebar.classList.toggle("collapsed");
            mainContent.classList.toggle("expanded");
        });
    }

    // ==========================================
    // 2. PROFILE POPUP & OVERLAY
    // ==========================================
    const profileToggle = document.getElementById("profileToggle");
    const profilePopup = document.getElementById("profilePopup");
    const overlay = document.getElementById("overlay");

    if (profileToggle && profilePopup && overlay) {
        profileToggle.addEventListener("click", function (e) {
            e.stopPropagation();
            profilePopup.classList.toggle("show");
            overlay.classList.toggle("show");
        });

        overlay.addEventListener("click", function () {
            profilePopup.classList.remove("show");
            overlay.classList.remove("show");
        });

        profilePopup.addEventListener("click", function (e) {
            e.stopPropagation();
        });
    }

    // ==========================================
    // 3. SIDEBAR DROPDOWN MENU
    // ==========================================
    const dropdowns = Array.from(document.querySelectorAll(".menu-dropdown"));

    if (dropdowns.length > 0) {
        dropdowns.forEach(dropdown => {
            const menuLink = dropdown.querySelector(".menu-link");
            if (menuLink) {
                menuLink.addEventListener("click", (e) => {
                    e.preventDefault();
                    e.stopPropagation();

                    dropdowns.forEach(other => {
                        if (other !== dropdown) other.classList.remove("active");
                    });

                    dropdown.classList.toggle("active");
                });
            }
        });
    }

    // ==========================================
    // 4. GLOBAL CLICK (TUTUP POPUP & DROPDOWN)
    // ==========================================
    document.addEventListener("click", function (e) {
        if (profileToggle && profilePopup && overlay) {
            if (!profileToggle.contains(e.target) && !profilePopup.contains(e.target)) {
                profilePopup.classList.remove("show");
                overlay.classList.remove("show");
            }
        }

        if (!e.target.closest(".menu-dropdown")) {
            dropdowns.forEach(dropdown => dropdown.classList.remove("active"));
        }
    });

    // ==========================================
    // 5. ACCORDION JADWAL KULIAH
    // ==========================================
    const scheduleToggle = document.getElementById("scheduleToggle");
    const scheduleContent = document.getElementById("scheduleContent");
    const scheduleArrow = document.getElementById("scheduleArrow");

    if (scheduleToggle && scheduleContent && scheduleArrow) {
        scheduleToggle.addEventListener("click", function () {
            scheduleContent.classList.toggle("show");
            scheduleArrow.classList.toggle("rotate");
        });
    }

    // ==========================================
    // 6. EKSEKUSI PENGAMBILAN DATA API YANG TERSISA
    // ==========================================
    muatDetailMahasiswaAPI(BASE_URL, token, FIXED_NIM);
    muatDaftarMataKuliahAPI(BASE_URL, token);
    muatSemesterAktifAPI(BASE_URL, token);

    // ==========================================
    // 7. TOMBOL KELUAR (LOGOUT)
    // ==========================================
    const btnLogout = document.querySelector(".popup-logout a");
    if (btnLogout) {
        btnLogout.addEventListener("click", function (e) {
            e.preventDefault();
            localStorage.clear();
            alert("Anda berhasil keluar.");
            window.location.href = "/";
        });
    }
});

// ==========================================================================
// 8. API 1: DETAIL MAHASISWA (MENGGUNAKAN ENDPOINT /me AGAR SINKRON)
// ==========================================================================
async function muatDetailMahasiswaAPI(baseUrl, userToken) {
    try {
        // Mengubah endpoint lama menjadi /api/akademik/users/me sesuai data mahasiswa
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
            // 1. Sinkronisasi Nama & NIM di Sidebar
            const sidebarName = document.querySelector(".profile-text h4");
            const sidebarNim = document.querySelector(".profile-text p");
            if (sidebarName) sidebarName.innerText = user.name || user.nama || "Mahasiswa";
            if (sidebarNim) sidebarNim.innerText = user.nomor_identitas || user.nim || "-";

            // 2. Sinkronisasi Nama & NIM di Popup Profile Sidebar
            const popupName = document.querySelector(".profile-text-popup h4");
            const popupNim = document.querySelector(".profile-text-popup p");
            if (popupName) popupName.innerText = user.name || user.nama || "Mahasiswa";
            if (popupNim) popupNim.innerText = user.nomor_identitas || user.nim || "-";

            // 3. Ucapan Selamat Datang (Greeting Header) - Versi Fleksibel Anti-Blank
            const namaUser = user.name || user.nama || "MAHASISWA";
            const greetingSpan = document.getElementById("dashboardSapaanNama");
            
            if (greetingSpan) {
                greetingSpan.innerText = namaUser.toUpperCase();
            } else {
                // Cadangan jika element span ID belum kamu tambahkan di blade
                const allHeaders = document.querySelectorAll("h2");
                allHeaders.forEach(h2 => {
                    if (h2.innerText.includes("HALO")) {
                        h2.innerHTML = `HALO, ${namaUser.toUpperCase()} 👋`;
                    }
                });
            }

            // 4. Sinkronisasi Box Info Akademik Utama di Dashboard (Menyesuaikan properti dari /me)
            const infoItems = document.querySelectorAll(".info-box .info-item p");
            if (infoItems.length >= 8) {
                infoItems[0].innerText = user.name || user.nama || "Mahasiswa";
                infoItems[1].innerText = user.nomor_identitas || user.nim || "-";
                infoItems[2].innerText = user.prodi?.nama_prodi || user.nama_prodi || user.jurusan || "D3 Teknik Informatika";
                infoItems[3].innerText = user.status || "Aktif";
                infoItems[4].innerText = user.semester_sekarang || user.semester || "4";
                infoItems[5].innerText = user.dosen_wali?.nama || user.pembimbing_akademik || "-";
                infoItems[6].innerText = user.total_sks || "0";
                infoItems[7].innerText = user.ipk || "-";
            }
        }
    } catch (error) {
        console.error("Koneksi API Detail Mahasiswa (/me) bermasalah:", error);
    }
}
// ==========================================
// 9. API 2: DATA MATA KULIAH (VERSI BYPASS DARURAT)
// ==========================================
async function muatDaftarMataKuliahAPI(baseUrl, userToken) {
    const scheduleList = document.getElementById("scheduleList");
    const matkulSelect = document.getElementById("matkulSelect");

    if (!scheduleList && !matkulSelect) return;

    try {
        const response = await fetch(`${baseUrl}/api/akademik/mata-kuliah`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${userToken}`,
                'Accept': 'application/json'
            }
        });

        const result = await response.json();
        
        // PANDUAN DEBUG: Kita cetak isi asli API di Console browser
        console.log("Isi asli API Mata Kuliah:", result);

        // Langsung bypass, ambil data mentah apa adanya
        // Jika result adalah array, pakai result. Jika result.data adalah array, pakai result.data
        let dataMatkul = result.data || result;

        // Paksa ubah menjadi array jika backend mengirimkan objek tunggal atau data bersarang
        if (dataMatkul && typeof dataMatkul === 'object' && !Array.isArray(dataMatkul)) {
            // Jika datanya dibungkus di dalam dataMatkul.data lagi
            if (Array.isArray(dataMatkul.data)) {
                dataMatkul = dataMatkul.data;
            } else if (Array.isArray(dataMatkul.data_mata_kuliah)) {
                dataMatkul = dataMatkul.data_mata_kuliah;
            } else {
                // Jika benar-benar objek tunggal, masukkan ke dalam array
                dataMatkul = [dataMatkul];
            }
        }

        // Render ke Dropdown Pilihan Form (KRS)
        if (matkulSelect && Array.isArray(dataMatkul)) {
            let optionsHTML = '<option value="">Pilih Mata Kuliah</option>';
            dataMatkul.forEach(matkul => {
                optionsHTML += `<option value="${matkul.id}">${matkul.nama_mk || matkul.nama_matkul || matkul.nama || 'Mata Kuliah'}</option>`;
            });
            matkulSelect.innerHTML = optionsHTML;
        }

        // Render ke Card List Jadwal Dashboard (Tanpa Guard/Validasi Ketat)
        if (scheduleList) {
            let cardsHTML = ""; 
            
            // Lakukan perulangan langsung
            dataMatkul.forEach(item => {
                cardsHTML += `
                    <div class="schedule-card">
                        <h4>${item.nama_mk || item.nama_matkul || item.nama || 'Nama Tidak Terbaca'}</h4>
                        <div class="schedule-grid">
                            <div class="schedule-item"><i class="fa-regular fa-clock"></i> Jam Default / Sesuai Jadwal</div>
                            <div class="schedule-item"><i class="fa-solid fa-bookmark"></i> ${item.sks || item.jumlah_sks || '0'} SKS</div>
                            <div class="schedule-item"><i class="fa-regular fa-user"></i> ${item.nama_dosen || item.dosen?.nama || 'Dosen Pengampu'}</div>
                            <div class="schedule-item"><i class="fa-regular fa-file-lines"></i> Kode: ${item.kode_mk || item.kode_matkul || item.kode || '-'}</div>
                            <div class="schedule-item"><i class="fa-regular fa-building"></i> ${item.ruang || item.ruangan || 'Ruang Kelas'}</div>
                            <div class="schedule-item"><i class="fa-solid fa-circle-check"></i> Aktif</div>
                        </div>
                    </div>
                `;
            });
            
            scheduleList.innerHTML = cardsHTML;
        }

    } catch (error) {
        console.error("Gagal memuat data mata kuliah dari API:", error);
        if (scheduleList) {
            // Jika crash/eror, tampilkan pesan eror aslinya agar tahu letak salahnya
            scheduleList.innerHTML = `<p style="color:red; text-align:center;">Eror JavaScript: ${error.message}</p>`;
        }
    }
}

// ==========================================
// 10. API 3: SEMESTER AKTIF (PERBAIKAN NESTED OBJECT)
// ==========================================
async function muatSemesterAktifAPI(baseUrl, userToken) {
    const semesterElement = document.getElementById("semesterAktif");
    if (!semesterElement) return;

    try {
        const response = await fetch(`${baseUrl}/api/akademik/semester/aktif`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${userToken}`,
                "Accept": "application/json"
            }
        });

        const result = await response.json();
        const dataSemester = result.data || result;

        if (response.ok && dataSemester) {
            // Karena data berupa Array [ ... ]
            if (Array.isArray(dataSemester) && dataSemester.length > 0) {
                const itemAktif = dataSemester[0];
                
                // Ambil string dari dalam objek tahun_akademik
                const teksTahun = itemAktif.tahun_akademik?.tahun_akademik || itemAktif.nama || "2026 Ganjil";
                const statusSmst = itemAktif.status ? ` (${itemAktif.status})` : "";
                
                semesterElement.innerText = `${teksTahun.toUpperCase()}${statusSmst.toUpperCase()}`;
            } else {
                // Fallback jika datanya objek tunggal langsung (bukan array)
                const teksTahun = dataSemester.tahun_akademik?.tahun_akademik || dataSemester.nama || "2026 Ganjil";
                semesterElement.innerText = teksTahun.toUpperCase();
            }
        } else {
            semesterElement.innerText = "SEMESTER AKTIF";
        }
    } catch (error) {
        console.error("Gagal memuat semester aktif:", error);
        semesterElement.innerText = "2026 GANJIL (AKTIF)"; // Fallback teks aman
    }
}