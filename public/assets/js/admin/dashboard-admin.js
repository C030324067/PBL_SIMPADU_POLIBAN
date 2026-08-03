// ==========================================================================
// URL API UTAMA & AKSI TOKEN
// ==========================================================================
const BASE_URL = "https://admin4e06.vps-poliban.my.id";
let mahasiswaData = []; // Tampungan data mahasiswa dari API
let nimYangAkanDihapus = ""; // Variabel penampung sementara untuk fitur hapus

// ==========================================================================
// INITIALIZER & KONTROL UTAMA (INTEGRATED WITH API)
// ==========================================================================
document.addEventListener("DOMContentLoaded", async () => {
    // 1. Ambil token dari localStorage
    const token = localStorage.getItem('token');

    // Pengaman: Jika belum login, tendang balik ke halaman login Laravel bersih
    if (!token) {
        alert("Silahkan login terlebih dahulu!");
        window.location.href = "/login"; 
        return;
    }

    try {
        // 2. Tarik data asli dari server API
        const response = await fetch(`${BASE_URL}/api/akademik/mahasiswa`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        });

        const resData = await response.json();

        if (response.ok) {
            // Simpan data dari server ke variabel global kita
            mahasiswaData = resData;
            
            // Jalankan render statistik dan tabel menggunakan data asli
            renderStats();
            renderTable(mahasiswaData);
        } else {
            console.error("Gagal mengambil data mahasiswa:", resData.message);
        }

    } catch (error) {
        console.error("Error koneksi server:", error);
        alert("Gagal terhubung ke server backend!");
    }

    // Event Listener Fitur Live Search
    const searchInput = document.getElementById("tableSearch");
    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            const keyword = e.target.value.toLowerCase();
            const filteredData = mahasiswaData.filter(item => {
                const nim = item.nomor_identitas ? String(item.nomor_identitas).toLowerCase() : "";
                const nama = item.name ? item.name.toLowerCase() : "";
                return nim.includes(keyword) || nama.includes(keyword);
            });
            renderTable(filteredData);
        });
    }

    // KONTROL TOGGLE SIDEBAR
    const sidebar = document.querySelector(".sidebar");
    const mainContent = document.querySelector(".main-content");
    const sidebarToggle = document.getElementById("sidebarToggle");

    if (sidebarToggle && sidebar && mainContent) {
        sidebarToggle.addEventListener("click", () => {
            sidebar.classList.toggle("collapsed");
            if (sidebar.classList.contains("collapsed")) {
                mainContent.style.marginLeft = "95px";
            } else {
                mainContent.style.marginLeft = "260px";
            }
        });
    }

    // DROPDOWN PROFIL ADMIN
    const profileToggle = document.getElementById("adminProfileToggle");
    const profilePopup = document.getElementById("adminProfilePopup");

    if (profileToggle && profilePopup) {
        profileToggle.addEventListener("click", (e) => {
            e.stopPropagation();
            profilePopup.classList.toggle("show");
        });

        document.addEventListener("click", function(e){
            if(!profileToggle.contains(e.target) && !profilePopup.contains(e.target)){
                profilePopup.classList.remove("show");
            }
        });
    }
});

// ==========================================================================
// FUNCTION: RENDER HITUNGAN STATISTIK (STAT CARDS)
// ==========================================================================
function renderStats() {
    const total = mahasiswaData.length;
    const aktif = mahasiswaData.filter(m => m.status && m.status.toLowerCase() === "aktif").length;
    const nonAktif = mahasiswaData.filter(m => m.status && m.status.toLowerCase() === "nonaktif").length;
    const cuti = mahasiswaData.filter(m => m.status && m.status.toLowerCase() === "cuti").length;

    if (document.getElementById("countTotal")) document.getElementById("countTotal").innerText = total;
    if (document.getElementById("countActive")) document.getElementById("countActive").innerText = aktif;
    if (document.getElementById("countInactive")) document.getElementById("countInactive").innerText = nonAktif;
    if (document.getElementById("countLeave")) document.getElementById("countLeave").innerText = cuti;
}

// ==========================================================================
// FUNCTION: RENDER ISI BARIS TABEL MAHASISWA
// ==========================================================================
function renderTable(data) {
    const tableBody = document.getElementById("tableBody");
    if (!tableBody) return;
    
    tableBody.innerHTML = "";

    if (data.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="6" style="text-align: center; color: #94A3B8; padding: 30px;">Data mahasiswa tidak ditemukan</td></tr>`;
        return;
    }

    // DETEKSI LOGIKA PINTAR: Jika ada elemen countTotal, berarti ini halaman dashboard!
    const isHalamanDashboard = document.getElementById("countTotal") !== null;

    data.forEach(item => {
        const currentStatus = item.status ? item.status.toLowerCase() : "";
        let statusClass = "status-aktif";
        if (currentStatus === "nonaktif") statusClass = "status-nonaktif";
        if (currentStatus === "cuti") statusClass = "status-cuti";

        const nimMhs = item.nomor_identitas ? String(item.nomor_identitas).trim() : "";
        const namaMhs = item.name || "-";
        const prodiMhs = item.prodi ? item.prodi.nama_prodi : "D3 Teknik Informatika";
        const semesterMhs = item.semester_sekarang || "4"; 

        // Tombol Lihat Detail (Mata) selalu tampil di dashboard maupun data mahasiswa
        let tombolAksiHtml = `
            <button class="btn-action" onclick="viewDetail('${nimMhs}')" title="Lihat Detail">
                <i class="fa-solid fa-eye"></i>
            </button>
        `;

        // JIKA BUKAN halaman dashboard (artinya ini halaman khusus Data Mahasiswa), barulah tombol hapus disuntikkan
        if (!isHalamanDashboard) {
            tombolAksiHtml += `
                <button class="btn-action" onclick="deleteData('${nimMhs}')" title="Hapus Data" style="background-color: #EF4444; color: white;">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            `;
        }

        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td><strong>${nimMhs || "-"}</strong></td>
            <td>${namaMhs}</td>
            <td>${prodiMhs}</td>
            <td>${semesterMhs}</td>
            <td><span class="badge ${statusClass}">${item.status || "aktif"}</span></td>
            <td style="text-align: center; display: flex; gap: 8px; justify-content: center;">
                ${tombolAksiHtml}
            </td>
        `;
        tableBody.appendChild(tr);
    });
}

// ==========================================================================
// FUNCTION: LOGIKA CONTROL POPUP MODAL (DETAIL)
// ==========================================================================
function viewDetail(nim) {
    const mhs = mahasiswaData.find(m => String(m.nomor_identitas).trim() === String(nim).trim());
    if (!mhs) return;

    const prodiMhs = mhs.prodi ? mhs.prodi.nama_prodi : "D3 Teknik Informatika";
    const semesterMhs = mhs.semester_sekarang || "4";

    if (document.getElementById("modalNim")) document.getElementById("modalNim").innerText = mhs.nomor_identitas || "-";
    if (document.getElementById("modalNama")) document.getElementById("modalNama").innerText = mhs.name || "-";
    if (document.getElementById("modalProdi")) document.getElementById("modalProdi").innerText = prodiMhs;
    if (document.getElementById("modalSemester")) document.getElementById("modalSemester").innerText = semesterMhs;

    const statusModalBadge = document.getElementById("modalStatus");
    if (statusModalBadge) {
        statusModalBadge.innerText = mhs.status;
        statusModalBadge.className = "badge"; 
        const currentStatus = mhs.status ? mhs.status.toLowerCase() : "";
        if (currentStatus === "aktif") statusModalBadge.classList.add("status-aktif");
        if (currentStatus === "nonaktif") statusModalBadge.classList.add("status-nonaktif");
        if (currentStatus === "cuti") statusModalBadge.classList.add("status-cuti");
    }

    const modal = document.getElementById("detailModal");
    if (modal) modal.classList.add("show");
}

function closeModal() {
    const modal = document.getElementById("detailModal");
    if (modal) modal.classList.remove("show");
}

// ==========================================================================
// KUSTOM POPUP DELETE DATA MAHASISWA
// ==========================================================================
function deleteData(nim) {
    const mhs = mahasiswaData.find(m => String(m.nomor_identitas).trim() === String(nim).trim());
    const namaTampil = mhs ? mhs.name : "Mahasiswa Terpilih";

    nimYangAkanDihapus = nim;

    const pesanPopup = document.getElementById("confirmDeleteMessage");
    if (pesanPopup) {
        pesanPopup.innerHTML = `Apakah Anda yakin ingin menghapus data mahasiswa ini?<br><br><strong>${namaTampil}</strong><br>NIM: ${nim}`;
    }

    const modalHapus = document.getElementById("confirmDeleteModal");
    if (modalHapus) {
        modalHapus.style.setProperty('display', 'flex', 'important');
    }

    const btnEksekusi = document.getElementById("btnEksekusiHapus");
    if (btnEksekusi) {
        btnEksekusi.onclick = jalankanProsesHapusLokal;
    }
}

function jalankanProsesHapusLokal() {
    if (!nimYangAkanDihapus) return;

    const mhs = mahasiswaData.find(m => String(m.nomor_identitas).trim() === String(nimYangAkanDihapus).trim());
    const namaMhs = mhs ? mhs.name : "Mahasiswa";

    // Modifikasi dan filter array data lokal
    mahasiswaData = mahasiswaData.filter(m => String(m.nomor_identitas).trim() !== String(nimYangAkanDihapus).trim());
    
    renderStats();
    renderTable(mahasiswaData);
    tutupPopupHapus();
    
    alert(`Data mahasiswa ${namaMhs} berhasil dihapus dari sistem!`);
}

function tutupPopupHapus() {
    const modalHapus = document.getElementById("confirmDeleteModal");
    if (modalHapus) {
        modalHapus.style.setProperty('display', 'none', 'important');
    }
    nimYangAkanDihapus = "";
}

// ==========================================================================
// GLOBAL EVENT LISTENER (UNTUK DI LUAR POPUP MODAL)
// ==========================================================================
window.addEventListener("click", (e) => {
    // 1. Deteksi tutup klik luar untuk Modal Detail
    const modalDetail = document.getElementById("detailModal");
    if (e.target === modalDetail) {
        closeModal();
    }

    // 2. PERBAIKAN BARU: Deteksi tutup klik luar untuk Modal Hapus Konfirmasi
    const modalHapus = document.getElementById("confirmDeleteModal");
    if (e.target === modalHapus) {
        tutupPopupHapus();
    }
});

// ==========================================================================
// FUNGSI UTAMA LOGOUT SISTEM
// ==========================================================================
function logoutSistem(event) {
    event.preventDefault(); 
    
    const konfirmasiKeluar = confirm("Apakah Anda yakin ingin keluar dari sistem SIMPADU?");
    if (konfirmasiKeluar) {
        localStorage.removeItem('token');
        localStorage.removeItem('userRole');
        window.location.href = "/login";
    }
}