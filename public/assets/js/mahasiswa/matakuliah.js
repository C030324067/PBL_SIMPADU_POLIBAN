document.addEventListener("DOMContentLoaded", function () {
    const BASE_URL = "https://admin4e06.vps-poliban.my.id";
    const token = localStorage.getItem('token');

    // ==========================================
    // 1. ELEMEN DOM (UI SESUAI HTML MATA KULIAH)
    // ==========================================
    const tableBody = document.getElementById("tableBody");
    const periodeSelect = document.getElementById("periodeSelect");
    const sidebar = document.querySelector(".sidebar");
    const sidebarToggle = document.getElementById("sidebarToggle");
    const profileToggle = document.getElementById("profileToggle");
    const profilePopup = document.getElementById("profilePopup");
    const overlay = document.getElementById("overlay");
    const menuDropdowns = document.querySelectorAll(".menu-dropdown");

    // Variabel global untuk menyimpan data dari API
    let masterMataKuliah = [];

    // Proteksi Halaman
    if (!token) {
        window.location.href = "login.html";
        return;
    }

    // ==========================================
    // 2. RUN UTAMA
    // ==========================================
    // Langkah 1: Muat profil login & detail mahasiswa secara sekuensial
    muatProfilDanAkademik(BASE_URL, token);

    // Langkah 2: Muat data master mata kuliah
    muatSemuaDataAkademik(BASE_URL, token);

    // Event saat dropdown filter periode diubah
    if (periodeSelect) {
        periodeSelect.addEventListener("change", function () {
            filterDanRenderTable(this.value);
        });
    }

    // ==========================================
    // 3. AMBIL DATA USER & DETAIL MAHASISWA (INTEGRASI DUA API)
    // ==========================================
    async function muatProfilDanAkademik(baseUrl, userToken) {
        try {
            // --- API 1: Ambil Data Login User Dasar ---
            const responseMe = await fetch(`${baseUrl}/api/akademik/users/me`, {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${userToken}`,
                    'Accept': 'application/json'
                }
            });
            const resultMe = await responseMe.json();
            const userMe = resultMe.data || resultMe;

            if (responseMe.ok && userMe) {
                const nimAktif = userMe.nomor_identitas || userMe.nim || "C007610001";
                let dataDetailMahasiswa = null;

                // --- API 2: Ambil Detail Informasi Mahasiswa dari Endpoint Baru ---
                try {
                    const responseDetail = await fetch(`${baseUrl}/api/akademik/users/mahasiswa/${nimAktif}`, {
                        method: 'GET',
                        headers: {
                            'Authorization': `Bearer ${userToken}`,
                            'Accept': 'application/json'
                        }
                    });
                    const resultDetail = await responseDetail.json();
                    dataDetailMahasiswa = resultDetail.data || resultDetail;
                    console.log("Data Detail Mahasiswa Berhasil Dimuat:", dataDetailMahasiswa);
                } catch (errDetail) {
                    console.error("Gagal memuat API detail mahasiswa spesifik:", errDetail);
                }

                // Penggabungan data (Merge Object) agar field spesifik dari kedua API bisa terbaca
                const user = { ...userMe, ...dataDetailMahasiswa };

                // SINKRONISASI SIDEBAR & POPUP
                const sidebarName = document.querySelector(".profile-text h4");
                const sidebarNim = document.querySelector(".profile-text p");
                if (sidebarName) sidebarName.innerText = user.name || user.nama || "Mahasiswa";
                if (sidebarNim) sidebarNim.innerText = user.nomor_identitas || user.nim || nimAktif;

                const popupName = document.querySelector(".profile-text-popup h4");
                const popupNim = document.querySelector(".profile-text-popup p");
                if (popupName) popupName.innerText = user.name || user.nama || "Mahasiswa";
                if (popupNim) popupNim.innerText = user.nomor_identitas || user.nim || nimAktif;

                // SINKRONISASI BOX INFO AKADEMIK UTAMA (.info-box)
                const infoItems = document.querySelectorAll(".info-box .info-item p");
                if (infoItems.length >= 8) {
                    infoItems[0].innerText = user.name || user.nama || "Mahasiswa"; // Nama Mahasiswa
                    infoItems[1].innerText = user.nomor_identitas || user.nim || nimAktif; // NIM
                    infoItems[2].innerText = user.prodi?.nama_prodi || user.prodi?.nama || user.nama_prodi || user.jurusan || "Teknik Informatika"; // Program Studi
                    // infoItems[3] Sengaja dilewati karena ini jatah Status Mahasiswa (diisi fungsi di bawah)
                    infoItems[4].innerText = user.semester_sekarang || user.semester_id || user.semester || "4"; // Semester
                    infoItems[5].innerText = user.dosen_wali?.nama || user.pembimbing_akademik || user.dosen_pa?.nama || "-"; // Dosen Wali
                    infoItems[6].innerText = user.total_sks || user.sks || user.total_sks_diambil || "0"; // Total SKS
                    infoItems[7].innerText = user.ipk || "-"; // IPK
                }

                // Panggil API Status Mahasiswa menggunakan ID relasi mahasiswa
                const mhsId = user.mahasiswa_id || user.id || 2; 
                muatStatusMahasiswaAPI(baseUrl, userToken, mhsId);
            }
        } catch (error) {

    console.error("DETAIL ERROR:", error);

    tableBody.innerHTML = `
        <tr>
            <td colspan="4"
                style="text-align:center;color:red;">
                ${error.message}
            </td>
        </tr>
    `;
}
    }

    async function muatStatusMahasiswaAPI(baseUrl, userToken, mhsId) {
        try {
            const response = await fetch(`${baseUrl}/api/akademik/mahasiswa/${mhsId}/status`, {
                method: 'GET',
                headers: { 'Authorization': `Bearer ${userToken}`, 'Accept': 'application/json' }
            });
            const result = await response.json();
            const statusTeks = result.data?.status || result.status || "Aktif";

            const infoItems = document.querySelectorAll(".info-box .info-item p");
            if (infoItems.length >= 4) {
                infoItems[3].innerText = statusTeks; 
            }
        } catch (error) {
            console.error("Gagal memuat status mahasiswa:", error);
            const infoItems = document.querySelectorAll(".info-box .info-item p");
            if (infoItems.length >= 4) infoItems[3].innerText = "Aktif";
        }
    }

// ==========================================
// FETCH DATA MATA KULIAH
// ==========================================
async function muatSemuaDataAkademik(baseUrl, userToken) {

    if (!tableBody) return;

    tableBody.innerHTML = `
        <tr>
            <td colspan="4" style="text-align:center;">
                Memuat data mata kuliah...
            </td>
        </tr>
    `;

    try {

        console.log("BASE_URL:", baseUrl);
        console.log("TOKEN:", userToken);

        const response = await fetch(
            `${baseUrl}/api/akademik/mata-kuliah`,
            {
                method: "GET",
                headers: {
                    "Authorization": `Bearer ${userToken}`,
                    "Accept": "application/json"
                }
            }
        );

        console.log("Status:", response.status);

        if (!response.ok) {

            const errorText = await response.text();

            console.error("Response Error:", errorText);

            throw new Error(
                `HTTP ${response.status}\n${errorText}`
            );
        }

        const result = await response.json();

        console.log("Response MK:", result);

        if (Array.isArray(result.data)) {
            masterMataKuliah = result.data;
        } else if (Array.isArray(result)) {
            masterMataKuliah = result;
        } else {
            masterMataKuliah = [];
        }

        console.log("Master MK:", masterMataKuliah);
        console.log("Jumlah MK:", masterMataKuliah.length);
        console.table(masterMataKuliah);

        if (periodeSelect && periodeSelect.value) {
            filterDanRenderTable(periodeSelect.value);
        } else {
            renderTable(masterMataKuliah);
        }

    } catch (error) {

        console.error("DETAIL ERROR:", error);

        tableBody.innerHTML = `
            <tr>
                <td colspan="4"
                    style="text-align:center;color:red;">
                    Gagal memuat data mata kuliah
                </td>
            </tr>
        `;
    }
}

// ==========================================
// FILTER DATA
// ==========================================
function filterDanRenderTable(periodeTeks) {

    if (!periodeTeks) {
        renderTable(masterMataKuliah);
        return;
    }

    let targetSemester = [];

    if (periodeTeks.toLowerCase().includes("ganjil")) {
        targetSemester = [1, 3, 5, 7];
    } else if (periodeTeks.toLowerCase().includes("genap")) {
        targetSemester = [2, 4, 6, 8];
    } else {
        renderTable(masterMataKuliah);
        return;
    }

    const dataDisaring = masterMataKuliah.filter(item => {
        return targetSemester.includes(
            parseInt(item.semester)
        );
    });

    renderTable(dataDisaring);
}

// ==========================================
// RENDER TABLE
// ==========================================
function renderTable(data) {

    if (!tableBody) return;

    if (!data || data.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="4" style="text-align:center;">
                    Tidak ada data mata kuliah
                </td>
            </tr>
        `;
        return;
    }

    tableBody.innerHTML = data.map(item => `
        <tr>
            <td>${item.kode_mk || item.id_mk}</td>
            <td>${item.nama_mk}</td>
            <td>${item.nama_dosen || 'Belum Ditentukan'}</td>
            <td>${item.sks} SKS</td>
        </tr>
    `).join("");
}
});