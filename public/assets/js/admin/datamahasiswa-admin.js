// ==========================================================================
// URL API UTAMA & AMBIL TOKEN
// ==========================================================================
const BASE_URL = "https://admin4e06.vps-poliban.my.id";
let dataMahasiswa = []; // Dikosongkan karena datanya mengambil dari database asli
let currentActiveNIM = "";
let nimYangAkanDihapus = ""; // Variabel global penampung sementara NIM yang diklik

// ==========================================================================
// INITIAL LOAD (AMBIL DATA DARI API)
// ==========================================================================
document.addEventListener("DOMContentLoaded", async () => {
    const token = localStorage.getItem('token');

    if (!token) {
        alert("Silahkan login terlebih dahulu!");
        window.location.href = "../login.html";
        return;
    }

    // PROTEKSI TAMBAHAN: Pastikan modal tersembunyi lewat JS saat pertama muat halaman
    const modalHapusAwal = document.getElementById("confirmDeleteModal");
    if (modalHapusAwal) {
        modalHapusAwal.style.display = "none";
    }

    // Ambil data pertama kali dari server
    await muatDataDariServer();
    await loadDosenWali();

    const searchInput = document.getElementById("searchMhs");
    const filterProdi = document.getElementById("filterProdi");
    const filterStatus = document.getElementById("filterStatus");

    if (searchInput) searchInput.addEventListener("input", jalankanFilter);
    if (filterProdi) filterProdi.addEventListener("change", jalankanFilter);
    if (filterStatus) filterStatus.addEventListener("change", jalankanFilter);
});

// Fungsi pembantu untuk reload data dari API
async function muatDataDariServer() {
    const token = localStorage.getItem('token');
    try {
        const response = await fetch(`${BASE_URL}/api/akademik/mahasiswa`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        });
        const resData = await response.json();
        if (response.ok) {
            dataMahasiswa = resData;
            renderTable(dataMahasiswa);
        } else {
            console.error("Gagal memuat data:", resData.message);
        }
    } catch (error) {
        console.error("Error koneksi server:", error);
    }
}

// ==========================================================================
// LOAD DATA DOSEN WALI
// ==========================================================================
async function loadDosenWali() {
    try {

        console.log("Request API:", API_DOSEN_WALI);

        const response = await fetch(API_DOSEN_WALI);

        console.log("Status:", response.status);

        const text = await response.text();

        console.log("Response:", text);

    } catch (error) {
        console.error("ERROR DOSEN WALI:", error);
    }
}

// ==========================================================================
// FILTER (DISESUAIKAN DENGAN FIELD DATABASE)
// ==========================================================================
function jalankanFilter() {
    const keyword = document.getElementById("searchMhs")?.value.toLowerCase() || "";
    const prodiValue = document.getElementById("filterProdi")?.value || "";
    const statusValue = document.getElementById("filterStatus")?.value || "";

    const filteredData = dataMahasiswa.filter(item => {
        const nimStr = item.nomor_identitas ? item.nomor_identitas.toLowerCase() : "";
        const namaStr = item.name ? item.name.toLowerCase() : "";
        const prodiStr = item.prodi ? item.prodi.nama_prodi : "";
        const statusStr = item.status ? item.status.toLowerCase() : "";

        const matchKeyword = nimStr.includes(keyword) || namaStr.includes(keyword);
        const matchProdi = prodiValue === "" || prodiStr === prodiValue;
        const matchStatus = statusValue === "" || statusStr === statusValue.toLowerCase();

        return matchKeyword && matchProdi && matchStatus;
    });

    renderTable(filteredData);
}

// ==========================================================================
// RENDER TABLE (HANYA SATU FUNGSI - OTOMATIS SELEKSI HALAMAN)
// ==========================================================================
function renderTable(data) {
    const tableBody = document.getElementById("mahasiswaTableBody");
    if (!tableBody) return;

    tableBody.innerHTML = "";

    if (data.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="6" style="text-align:center;padding:30px;color:#94A3B8;">
                    Data mahasiswa tidak ditemukan
                </td>
            </tr>
        `;
        return;
    }

    const isHalamanDataMahasiswa = document.getElementById("searchMhs") !== null;

    data.forEach(item => {
        const currentStatus = item.status ? item.status.toLowerCase() : "";
        let statusClass = "status-aktif";
        if (currentStatus === "nonaktif") statusClass = "status-nonaktif";
        if (currentStatus === "cuti") statusClass = "status-cuti";

        const nimMhs = item.nomor_identitas || "-";
        const namaMhs = item.name || "-";
        const prodiMhs = item.prodi ? item.prodi.nama_prodi : "D3 Teknik Informatika";
        const semesterMhs = item.semester_sekarang || "4";

        let tombolAksiHtml = `
            <button class="btn-action btn-view" onclick="viewDetail('${nimMhs}')" title="Lihat Detail">
                <i class="fa-solid fa-eye"></i>
            </button>
        `;

        if (isHalamanDataMahasiswa) {
            tombolAksiHtml += `
                <button class="btn-action btn-delete" onclick="deleteData('${nimMhs}')" title="Hapus Mahasiswa" style="background-color: #EF4444; color: white; border: none; padding: 6px 10px; border-radius: 6px; cursor: pointer;">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            `;
        }

        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td><strong>${nimMhs}</strong></td>
            <td>${namaMhs}</td>
            <td>${prodiMhs}</td>
            <td style="text-align:center;">${semesterMhs}</td>
            <td><span class="badge ${statusClass}">${item.status || "aktif"}</span></td>
            <td>
                <div class="crud-actions" style="display:flex;gap:8px;justify-content:center;">
                    ${tombolAksiHtml}
                </div>
            </td>
        `;
        tableBody.appendChild(tr);
    });
}

// ==========================================================================
// VIEW DETAIL
// ==========================================================================
function viewDetail(nim) {
    const mhs = dataMahasiswa.find(m => m.nomor_identitas === nim);
    if (!mhs) return;

    currentActiveNIM = nim;

    document.querySelector(".table-container-card").style.display = "none";
    if (document.querySelector(".filter-action-row")) document.querySelector(".filter-action-row").style.display = "none";
    document.getElementById("detailMahasiswaArea").style.display = "block";

    const prodiMhs = mhs.prodi ? mhs.prodi.nama_prodi : "D3 Teknik Informatika";

    document.getElementById("mainTitleHeader").innerText = "Profil Lengkap Mahasiswa";
    document.getElementById("subTitleHeader").innerText = "Detail data akademik & riwayat " + mhs.name;
    document.getElementById("detailNamaHeader").innerText = mhs.name;
    document.getElementById("detailNimHeader").innerText = mhs.nomor_identitas || "-";
    document.getElementById("detailNama").innerText = mhs.name;
    document.getElementById("detailJurusan").innerText = prodiMhs;
    document.getElementById("detailSemester").innerText = mhs.semester_sekarang || "4";
    document.getElementById("detailEmail").innerText = mhs.email || "-";
    document.getElementById("detailHp").innerText = mhs.nomor_hp || "08xxxxxxxxx"; 
    document.getElementById("detailAlamat").innerText = mhs.alamat || "Banjarmasin";

    const statusBadge = document.getElementById("detailStatusTeks");
    statusBadge.innerText = mhs.status;
    statusBadge.className = "badge";

    const currentStatus = mhs.status ? mhs.status.toLowerCase() : "";
    if (currentStatus === "aktif") {
        statusBadge.classList.add("status-aktif");
    } else if (currentStatus === "nonaktif") {
        statusBadge.classList.add("status-nonaktif");
    } else {
        statusBadge.classList.add("status-cuti");
    }
}

// ==========================================================================
// KEMBALI KE TABEL
// ==========================================================================
function kembaliKeTabel() {
    document.querySelector(".table-container-card").style.display = "block";
    if (document.querySelector(".filter-action-row")) document.querySelector(".filter-action-row").style.display = "flex";
    document.getElementById("detailMahasiswaArea").style.display = "none";
    document.getElementById("mainTitleHeader").innerText = "Dashboard";
    document.getElementById("subTitleHeader").innerText = "Selamat Datang Admin";
}

// ==========================================================================
// SUBMIT FORM TAMBAH (API INTEGRATED VIA POST)
// ==========================================================================
const formTambah = document.getElementById("formTambahMahasiswa");

if (formTambah) {
    formTambah.addEventListener("submit", async function(e) {
        e.preventDefault();
        const token = localStorage.getItem('token');

        const nim = document.getElementById("inputNim").value;
        const nama = document.getElementById("inputNama").value;
        const email = document.getElementById("inputEmail") ? document.getElementById("inputEmail").value : `${nim}@mahasiswa.simpadu.ac.id`;
        const username = nama.toLowerCase().replace(/\s+/g, '');

        const dataKirim = {
            name: nama,
            username: username,
            nomor_identitas: nim,
            email: email,
            password: "mahasiswa123"
        };

        try {
            const response = await fetch(`${BASE_URL}/api/akademik/mahasiswa/register`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(dataKirim)
            });

            const result = await response.json();

            if (response.ok) {
                await muatDataDariServer();
                tutupModal();
                this.reset();

                const successPopup = document.getElementById("successPopup");
                if (successPopup) {
                    successPopup.classList.add("show");
                } else {
                    alert('Data mahasiswa baru berhasil disimpan di server!');
                }
            } else {
                alert("Gagal menyimpan data: " + (result.message || "Periksa kembali inputan Anda."));
            }
        } catch (error) {
            console.error("Error post data:", error);
            alert("Terjadi kesalahan sistem saat menghubungi server backend.");
        }
    });
}

// ==========================================================================
// CONTROL MODAL TAMBAH
// ==========================================================================
function bukaModal() {
    const detailArea = document.getElementById("detailMahasiswaArea");
    if (detailArea) detailArea.style.display = "none";

    const tableCard = document.querySelector(".table-container-card");
    const filterRow = document.querySelector(".filter-action-row");

    if (tableCard) tableCard.style.display = "block";
    if (filterRow) filterRow.style.display = "flex";

    document.getElementById("mainTitleHeader").innerText = "Dashboard";
    document.getElementById("subTitleHeader").innerText = "Selamat Datang Admin";

    const modal = document.getElementById("modalTambah");
    if (modal) modal.style.display = "flex";
}

function tutupModal() {
    document.getElementById("modalTambah").style.display = "none";
}

// ==========================================================================
// TOGGLE SIDEBAR & DROPDOWN LOGOUT PROFIL
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
    const sidebar = document.querySelector(".sidebar");
    const mainContent = document.querySelector(".main-content");
    const sidebarToggle = document.querySelector(".toggle-btn");

    if (sidebarToggle) {
        sidebarToggle.addEventListener("click", () => {
            sidebar.classList.toggle("collapsed");
            if (sidebar.classList.contains("collapsed")) {
                mainContent.style.marginLeft = "95px";
            } else {
                mainContent.style.marginLeft = "260px";
            }
        });
    }
});

const profileToggle = document.getElementById("adminProfileToggle");
const profilePopup = document.getElementById("adminProfilePopup");

if (profileToggle && profilePopup) {
    profileToggle.addEventListener("click", () => {
        profilePopup.classList.toggle("show");
    });
}

/* Global Klik Luar Dokumen */
document.addEventListener("click", function(e){
    if(profileToggle && profilePopup) {
        if(!profileToggle.contains(e.target) && !profilePopup.contains(e.target)){
            profilePopup.classList.remove("show");
        }
    }

    const modalTambah = document.getElementById("modalTambah");
    if (e.target === modalTambah) {
        tutupModal();
    }

    const modalHapus = document.getElementById("confirmDeleteModal");
    if (e.target === modalHapus) {
        tutupPopupHapus();
    }
});

// ==========================================================================
// MODE EDIT (MENYESUAIKAN VALUE INPUT DENGAN PROPERTY API)
// ==========================================================================
function masukModeEdit() {
    const mhs = dataMahasiswa.find(m => m.nomor_identitas === currentActiveNIM);
    if (!mhs) return;

    document.getElementById("actionBtnContainer").innerHTML = `
        <button class="btn-back-custom" style="background:#22C55E;" onclick="simpanPerubahanData()">
            <i class="fa-solid fa-floppy-disk"></i> Simpan Data
        </button>
    `;

    const namaMhs = mhs.name || "";
    const prodiMhs = mhs.prodi ? mhs.prodi.nama_prodi : "D3 Teknik Informatika";
    const semesterMhs = mhs.semester_sekarang || "4";
    const emailMhs = mhs.email || "";
    const hpsMhs = mhs.nomor_hp || "";
    const alamatMhs = mhs.alamat || "";
    const statusMhs = mhs.status || "aktif";

    document.getElementById("detailNama").innerHTML = `<input type="text" id="editNamaInput" class="form-edit-inline" value="${namaMhs}">`;
    document.getElementById("detailSemester").innerHTML = `<input type="number" id="editSemesterInput" class="form-edit-inline" value="${semesterMhs}">`;
    
    document.getElementById("detailJurusan").innerHTML = `
        <select id="editProdiInput" class="form-edit-inline">
            <option value="D3 Teknik Informatika" ${prodiMhs.includes("Informatika") ? "selected" : ""}>D3 Teknik Informatika</option>
            <option value="D3 Teknik Elektro" ${prodiMhs.includes("Elektro") ? "selected" : ""}>D3 Teknik Elektro</option>
            <option value="D3 Sistem Informasi Kota Cerdas" ${prodiMhs.includes("Sistem") ? "selected" : ""}>D3 Sistem Informasi Kota Cerdas</option>
        </select>
    `;

    document.getElementById("detailStatusTeks").innerHTML = `
        <select id="editStatusInput" class="form-edit-inline">
            <option value="aktif" ${statusMhs.toLowerCase() === "aktif" ? "selected" : ""}>Aktif</option>
            <option value="nonaktif" ${statusMhs.toLowerCase() === "nonaktif" ? "selected" : ""}>Non-Aktif</option>
            <option value="cuti" ${statusMhs.toLowerCase() === "cuti" ? "selected" : ""}>Cuti</option>
        </select>
    `;

    document.getElementById("detailEmail").innerHTML = `<input type="email" id="editEmailInput" class="form-edit-inline" value="${emailMhs}">`;
    document.getElementById("detailHp").innerHTML = `<input type="text" id="editHpInput" class="form-edit-inline" value="${hpsMhs}">`;
    document.getElementById("detailAlamat").innerHTML = `<input type="text" id="editAlamatInput" class="form-edit-inline" value="${alamatMhs}">`;
}

function simpanPerubahanData() {
    const indexMhs = dataMahasiswa.findIndex(m => m.nomor_identitas === currentActiveNIM);
    if (indexMhs === -1) return;

    dataMahasiswa[indexMhs].name = document.getElementById("editNamaInput").value;
    dataMahasiswa[indexMhs].semester_sekarang = parseInt(document.getElementById("editSemesterInput").value);
    dataMahasiswa[indexMhs].status = document.getElementById("editStatusInput").value;
    dataMahasiswa[indexMhs].email = document.getElementById("editEmailInput").value;
    dataMahasiswa[indexMhs].nomor_hp = document.getElementById("editHpInput").value;
    dataMahasiswa[indexMhs].alamat = document.getElementById("editAlamatInput").value;

    document.getElementById("successPopup").classList.add("show");
    jalankanFilter();
}

function tutupPopup() {
    document.getElementById("successPopup").classList.remove("show");
    document.getElementById("actionBtnContainer").innerHTML = `
        <button class="btn-back-custom" style="background:#EAB308;" onclick="masukModeEdit()">
            <i class="fa-solid fa-pen-to-square"></i> Edit Data
        </button>
    `;
    viewDetail(currentActiveNIM);
}

// ==========================================================================
// FITUR DELETE DATA MAHASISWA DENGAN POPUP KONFIRMASI KUSTOM
// ==========================================================================
function deleteData(nim) {
    const mhs = dataMahasiswa.find(m => m.nomor_identitas === nim);
    if (!mhs) return;

    nimYangAkanDihapus = nim;

    const pesanPopup = document.getElementById("confirmDeleteMessage");
    if (pesanPopup) {
        pesanPopup.innerHTML = `Apakah Anda yakin ingin menghapus data mahasiswa ini?<br><br><strong>${mhs.name}</strong><br>NIM: ${nim}`;
    }

    const modalHapus = document.getElementById("confirmDeleteModal");
    if (modalHapus) {
        modalHapus.style.display = "flex";
    }

    const btnEksekusi = document.getElementById("btnEksekusiHapus");
    if (btnEksekusi) {
        btnEksekusi.onclick = jalankanProsesHapusLokal;
    }
}

function jalankanProsesHapusLokal() {
    if (!nimYangAkanDihapus) return;

    const mhs = dataMahasiswa.find(m => m.nomor_identitas === nimYangAkanDihapus);
    const namaMhs = mhs ? mhs.name : "";

    // Ambil status elemen sebelum ditutup untuk melihat apakah sedang di halaman detail
    const panelDetail = document.getElementById("detailMahasiswaArea");
    const isSedangMembukaDetail = panelDetail && panelDetail.style.display === "block";

    dataMahasiswa = dataMahasiswa.filter(m => m.nomor_identitas !== nimYangAkanDihapus);
    
    jalankanFilter();
    tutupPopupHapus();
    
    alert(`Data mahasiswa ${namaMhs} berhasil dihapus dari sistem!`);
    
    // HANYA kembali ke tabel jika posisi admin sebelumnya sedang melihat profil detailnya
    if (isSedangMembukaDetail && typeof kembaliKeTabel === "function") {
        kembaliKeTabel();
    }
}

function tutupPopupHapus() {
    const modalHapus = document.getElementById("confirmDeleteModal");
    if (modalHapus) {
        modalHapus.style.display = "none";
    }
    nimYangAkanDihapus = ""; 
}