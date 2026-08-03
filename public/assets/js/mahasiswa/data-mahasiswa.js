document.addEventListener("DOMContentLoaded", function () {
    const BASE_URL = "https://admin4e06.vps-poliban.my.id";
    const token = localStorage.getItem('token');

    // ==========================================
    // 1. ELEMEN DOM INTERAKSI UI
    // ==========================================
    const sidebarToggle = document.getElementById("sidebarToggle");
    const sidebar = document.querySelector(".sidebar");
    const mainContent = document.querySelector(".main-content");
    const profileToggle = document.getElementById("profileToggle");
    const profilePopup = document.getElementById("profilePopup");
    const overlay = document.getElementById("overlay");
    const dropdowns = document.querySelectorAll(".menu-dropdown");

    // Elemen Dropdown Wilayah bertingkat (SINKRON & KONSISTEN)
    const provinsiSelect = document.getElementById("provinsiSelect");
    const kotaSelect = document.getElementById("kotaSelect");

    // Proteksi Login
    if (!token) {
        window.location.href = "login.html";
        return;
    }

    // ==========================================
    // 2. JALANKAN PROSES AMBIL DATA UTAMA (API)
    // ==========================================
    // SEKARANG SINKRON: Profil baru akan dimuat jika render Provinsi benar-benar SELESAI
    muatDaftarProvinsiAPI(BASE_URL, token).then((sukses) => {
        if (sukses) {
            muatProfilLengkapMahasiswa(BASE_URL, token);
        }
    });

    // Event Listener manual ketika user mengubah Dropdown Provinsi di Form Edit
    if (provinsiSelect) {
        provinsiSelect.addEventListener("change", function () {
            const provinsiId = this.value; 
            if (provinsiId) {
                muatDaftarKotaAPI(BASE_URL, token, provinsiId);
            } else {
                if (kotaSelect) kotaSelect.innerHTML = '<option value="">Pilih Kota</option>';
            }
        });
    }

    // ==========================================
    // 3. LOGIKA SIDEBAR & DROPDOWN TOGGLE
    // ==========================================
    if (sidebarToggle && sidebar && mainContent) {
        sidebarToggle.addEventListener("click", function (e) {
            e.stopPropagation();
            sidebar.classList.toggle("collapsed");
            mainContent.classList.toggle("sidebar-collapsed");
        });
    }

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

    dropdowns.forEach(dropdown => {
        const menuLink = dropdown.querySelector(".menu-link");
        if (menuLink) {
            menuLink.addEventListener("click", function (e) {
                e.preventDefault();
                e.stopPropagation();
                dropdowns.forEach(other => {
                    if (other !== dropdown) {
                        other.classList.remove("active");
                    }
                });
                dropdown.classList.toggle("active");
            });
        }
    });

    // Click Outside
    document.addEventListener("click", function (e) {
        if (profileToggle && profilePopup && !profileToggle.contains(e.target) && !profilePopup.contains(e.target)) {
            profilePopup.classList.remove("show");
            if (overlay) overlay.classList.remove("show");
        }
        if (!e.target.closest(".menu-dropdown")) {
            dropdowns.forEach(dropdown => {
                dropdown.classList.remove("active");
            });
        }
    });

    // Input NIK & KK Filter (Hanya Angka & Maksimal 16 Digit)
    document.querySelectorAll('.nik-input, #nikInput').forEach(input => {
        input.addEventListener('input', function () {
            this.value = this.value.replace(/\D/g, '').slice(0, 16);
        });
    });

    // ==========================================
    // 4. AMBIL DAFTAR PROVINSI DARI API (FIXED PROMISE)
    // ==========================================
    async function muatDaftarProvinsiAPI(baseUrl, userToken) {
        const selects = document.querySelectorAll("#provinsiSekolah, #provinsiSelect");
        if (selects.length === 0) return false;

        try {
            const response = await fetch(`${baseUrl}/api/akademik/wilayah/provinsi`, {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${userToken}`,
                    'Accept': 'application/json'
                }
            });

            const dataProvinsi = await response.json();

            if (response.ok && Array.isArray(dataProvinsi)) {
                selects.forEach(selectElement => {
                    let optionsHTML = '<option value="">Pilih Provinsi</option>';
                    dataProvinsi.forEach(prov => {
                        optionsHTML += `<option value="${prov.id}" data-nama="${prov.nama}">${prov.nama}</option>`;
                    });
                    selectElement.innerHTML = optionsHTML;
                });
                return true; 
            }
            return false;
        } catch (error) {
            console.error("Gagal memuat daftar provinsi:", error);
            return false;
        }
    }

    // ==========================================
    // 5. AMBIL DAFTAR KOTA (FIXED NULL PROTECTION)
    // ==========================================
    async function muatDaftarKotaAPI(baseUrl, userToken, provinsiId, nilaiTerpilih = "") {
        if (!kotaSelect) return;
        
        kotaSelect.innerHTML = '<option value="">Memuat data kota...</option>';

        try {
            // Catatan: Endpoint API tetap menggunakan struktur /kabupaten sesuai dengan routing bawaan API Anda
            const response = await fetch(`${baseUrl}/api/akademik/wilayah/provinsi/${provinsiId}/kabupaten`, {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${userToken}`,
                    'Accept': 'application/json'
                }
            });

            const dataKota = await response.json();

            if (response.ok && Array.isArray(dataKota)) {
                kotaSelect.innerHTML = '<option value="">Pilih Kota</option>';
                dataKota.forEach(kab => {
                    const option = document.createElement("option");
                    option.value = kab.id;
                    option.innerText = kab.nama;
                    option.setAttribute("data-nama", kab.nama);
                    
                    if (nilaiTerpilih) {
                        const namaKotaBersih = kab.nama.trim().toLowerCase();
                        const nilaiTargetBersih = String(nilaiTerpilih).trim().toLowerCase();
                        
                        if (namaKotaBersih === nilaiTargetBersih || String(kab.id) === nilaiTargetBersih) {
                            option.selected = true;
                        }
                    }
                    kotaSelect.appendChild(option);
                });
            } else {
                kotaSelect.innerHTML = '<option value="">Gagal memuat data kota</option>';
            }
        } catch (error) {
            console.error("Gagal memuat daftar kota:", error);
            kotaSelect.innerHTML = '<option value="">Pilih Kota</option>';
        }
    }

    // ==========================================
    // 6. SINKRONISASI DATA PROFIL DARI API DETAIL USER
    // ==========================================
    async function muatProfilLengkapMahasiswa(baseUrl, userToken) {
        try {
            const response = await fetch(`${baseUrl}/api/akademik/users/me`, {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${userToken}`,
                    'Accept': 'application/json'
                }
            });
            const result = await response.json();
            const user = result.data || result;

            if (response.ok && user) {
                const biodataEntries = document.querySelectorAll(".entry");
                
                let userProvinsiValue = user.provinsi_id || user.provinsi || user.nama_provinsi || "";
                let userKotaValue = user.kabupaten_id || user.kota_id || user.kabupaten || user.kota || user.kabupaten_kota || "";

                biodataEntries.forEach(entry => {
                    const labelNode = entry.querySelector(".label");
                    const valueNode = entry.querySelector(".val, .text-mode");
                    const inputNode = entry.querySelector(".edit-mode input, .edit-mode select");
                    
                    if (labelNode) {
                        const labelText = labelNode.innerText.trim().toLowerCase().replace(/[\s.:\/()]/g, '');
                        let dataValue = "";

                        if (labelText === "nim" || labelText === "nomoridentitas") {
                            dataValue = user.nomor_identitas || user.nim;
                        } else if (labelText === "namamahasiswa" || labelText === "nama" || labelText === "namarekening") {
                            dataValue = user.name || user.nama;
                        } else if (labelText === "programstudi" || labelText === "prodi") {
                            dataValue = user.prodi?.nama_prodi || user.prodi?.nama || user.nama_prodi;
                        } else if (labelText === "angkatan" || labelText === "periodemasuk") {
                            dataValue = user.angkatan || user.periode_masuk;
                        } else if (labelText === "jeniskelamin" || labelText === "jk") {
                            dataValue = user.jenis_kelamin || user.jk || user.sex;
                        } else if (labelText === "tempatlahir") {
                            dataValue = user.tempat_lahir;
                        } else if (labelText === "tanggallahir") {
                            dataValue = user.tanggal_lahir;
                        } else if (labelText === "agama") {
                            dataValue = user.agama;
                        } else if (labelText === "alamat") {
                            dataValue = user.alamat || user.alamat_mahasiswa;
                        } else if (labelText === "emailkampus") {
                            dataValue = user.email || user.email_kampus;
                        } else if (labelText === "emailpribadi") {
                            dataValue = user.email_pribadi || user.email;
                        } else if (labelText === "notelepon" || labelText === "nohp") {
                            dataValue = user.no_hp || user.telepon;
                        } else if (labelText === "niknoktp") {
                            dataValue = user.nik || user.no_ktp;
                        } else if (labelText === "statusmahasiswa") {
                            dataValue = user.status;
                        } else if (labelText === "provinsi") {
                            dataValue = userProvinsiValue;
                        } else if (labelText === "kota" || labelText === "kabupaten") {
                            dataValue = userKotaValue;
                        } else if (labelText === "kecamatan") {
                            dataValue = user.kecamatan || user.nama_kecamatan;
                        } else if (labelText === "kodepos") {
                            dataValue = user.kode_pos || user.kodepos;
                        }

                        if (dataValue && valueNode) {
                            valueNode.innerText = dataValue;
                        }

                        if (dataValue && inputNode) {
                            if (inputNode.tagName === "SELECT") {
                                if (labelText === "provinsi") {
                                    let opsiTerpilih = Array.from(inputNode.options).find(opt => {
                                        const valTarget = String(dataValue).trim().toLowerCase();
                                        const optValue = String(opt.value).trim().toLowerCase();
                                        const optText = String(opt.text).trim().toLowerCase();
                                        const optDataNama = opt.getAttribute("data-nama") ? String(opt.getAttribute("data-nama")).trim().toLowerCase() : "";
                                        
                                        return optValue === valTarget || optText === valTarget || optDataNama === valTarget;
                                    });

                                    if (opsiTerpilih && opsiTerpilih.value !== "") {
                                        inputNode.value = opsiTerpilih.value;
                                        muatDaftarKotaAPI(baseUrl, userToken, opsiTerpilih.value, userKotaValue);
                                    } else {
                                        const newOpt = document.createElement("option");
                                        newOpt.value = dataValue;
                                        newOpt.innerText = dataValue;
                                        newOpt.selected = true;
                                        inputNode.appendChild(newOpt);
                                    }
                                } else {
                                    inputNode.value = dataValue;
                                }
                            } else {
                                inputNode.value = dataValue;
                            }
                        }
                    }
                });

                const sidebarNames = document.querySelectorAll(".profile-text h4, .profile-text-popup h4");
                const sidebarNims = document.querySelectorAll(".profile-text p, .profile-text-popup p");
                
                sidebarNames.forEach(el => el.innerText = user.name || user.nama || "Mahasiswa");
                sidebarNims.forEach(el => el.innerText = user.nomor_identitas || user.nim || "-");
            }
        } catch (error) {
            console.error("Gagal melakukan render profil user:", error);
        }
    }
});

// ==========================================
// 7. NAVIGASI TAB MENU
// ==========================================
function openTab(evt, tabName) {
    let i;
    const tabcontent = document.getElementsByClassName("tab-content");
    for (i = 0; i < tabcontent.length; i++) {
        tabcontent[i].style.display = "none";
    }

    const tablinks = document.getElementsByClassName("tab");
    for (i = 0; i < tablinks.length; i++) {
        tablinks[i].className = tablinks[i].className.replace(" active", "");
    }

    const targetTab = document.getElementById(tabName);
    if (targetTab) {
        targetTab.style.display = "block";
    }
    evt.currentTarget.className += " active";
}

// ==========================================
// 8. TOGGLE FORM EDIT MODE
// ==========================================
let isEditMode = false;

function toggleEditMode() {
    const editBtn = document.getElementById("editBtn");
    const textModes = document.querySelectorAll(".text-mode");
    const editModes = document.querySelectorAll(".edit-mode");
    const infoGrid = document.querySelector(".info-grid");
    const detailGrid = document.querySelector(".detail-grid");

    if (!isEditMode) {
        editModes.forEach(el => {
            const input = el.querySelector("input, select");
            const textMode = el.parentElement.querySelector(".text-mode");

            if (input && textMode) {
                if (input.id !== "kotaSelect") {
                    input.value = textMode.textContent.trim();
                }
            }
            el.style.display = "block";
        });

        textModes.forEach(el => {
            el.style.display = "none";
        });

        document.querySelectorAll('.detail-grid').forEach(grid => {
            grid.classList.add('edit-mode-active');
        });

        if (editBtn) {
            editBtn.innerHTML = '<i class="fa-solid fa-floppy-disk"></i> Simpan';
            editBtn.className = "btn btn-success";
        }
        isEditMode = true;
    } else {
        editModes.forEach(el => {
            const input = el.querySelector("input, select");
            const textMode = el.parentElement.querySelector(".text-mode");

            if (input && textMode) {
                if(input.tagName === "SELECT" && input.options[input.selectedIndex]) {
                    textMode.textContent = input.options[input.selectedIndex].text;
                } else {
                    textMode.textContent = input.value;
                }
            }
            el.style.display = "none";
        });

        textModes.forEach(el => {
            el.style.display = "block";
        });

        infoGrid?.classList.remove("edit-mode-active");
        detailGrid?.classList.remove("edit-mode-active");

        if (editBtn) {
            editBtn.innerHTML = '<i class="fa-solid fa-pen"></i> Edit';
            editBtn.className = "btn btn-warning";
        }
        isEditMode = false;

        const successPopup = document.getElementById("successPopup");
        if (successPopup) {
            successPopup.classList.add("show");
            setTimeout(() => {
                successPopup.classList.remove("show");
            }, 3000);
        }
    }
}

/* ==========================================================================
   FITUR LIVE GANTI FOTO PROFIL MAHASISWA (ANTI-RESET SAAT DI-REFRESH)
   ========================================================================== */
document.addEventListener("DOMContentLoaded", function () {
    const photoBox = document.querySelector('.photo-box');
    const inputFileFoto = document.getElementById('inputFileFoto');
    const fotoMahasiswa = document.getElementById('fotoMahasiswa');
    const avatarSidebar = document.querySelector('.avatar img');

    if (photoBox && inputFileFoto) {
        photoBox.addEventListener('click', function () {
            inputFileFoto.click();
        });

        inputFileFoto.addEventListener('click', function (e) {
            e.stopPropagation();
        });

        inputFileFoto.addEventListener('change', function () {
            const file = this.files[0];

            if (file) {
                if (file.size > 1 * 1024 * 1024) {
                    alert("Ukuran file terlalu besar! Maksimal adalah 1 MB.");
                    this.value = "";
                    return;
                }

                const reader = new FileReader();

                reader.onload = function (e) {
                    if (fotoMahasiswa) {
                        fotoMahasiswa.src = e.target.result;
                    }

                    if (avatarSidebar) {
                        avatarSidebar.src = e.target.result;
                    }

                    localStorage.setItem('foto_mahasiswa_live', e.target.result);

                    const successPopup = document.getElementById('successPopup');
                    if (successPopup) {
                        const popupText = successPopup.querySelector('span');
                        if (popupText) popupText.innerText = "Foto profil berhasil diperbarui!";
                        
                        successPopup.classList.add('show');
                        setTimeout(() => {
                            successPopup.classList.remove('show');
                        }, 3000);
                    }
                };

                reader.readAsDataURL(file);
            }
        });
    }

    const fotoLama = localStorage.getItem('foto_mahasiswa_live');
    if (fotoLama) {
        if (fotoMahasiswa) fotoMahasiswa.src = fotoLama;
        if (avatarSidebar) avatarSidebar.src = fotoLama;
    }
});

// ==========================================================================
// FUNGSI SIMPAN PERUBAHAN EDIT DATA (VERSI LIVE DEMO LOKAL - ANTI RESET)
// ==========================================================================
window.simpanPerubahanProfilAPI = async function () {
    const container = document.getElementById("info-mahasiswa-container");
    if (!container) return;

    const entries = container.querySelectorAll(".entry");
    let dataHasilEdit = {};

    entries.forEach(entry => {
        const textElement = entry.querySelector(".text-mode");
        const inputElement = entry.querySelector(".edit-mode input, .edit-mode select");
        const labelElement = entry.querySelector(".label");

        if (inputElement && textElement && labelElement) {
            const labelTeks = labelElement.innerText.trim();
            let nilaiBaru = inputElement.value.trim();

            if (inputElement.tagName === "SELECT") {
                const teksTerpilih = inputElement.options[inputElement.selectedIndex].text;
                textElement.innerText = teksTerpilih;
                dataHasilEdit[labelTeks] = nilaiBaru;
                dataHasilEdit[labelTeks + "_teks"] = teksTerpilih;
            } else {
                textElement.innerText = nilaiBaru;
                dataHasilEdit[labelTeks] = nilaiBaru;
            }
        }
    });

    localStorage.setItem("data_mahasiswa_lokal_edit", JSON.stringify(dataHasilEdit));

    entries.forEach(entry => {
        const textMode = entry.querySelector(".text-mode");
        const editMode = entry.querySelector(".edit-mode");
        if (textMode) textMode.style.display = "block";
        if (editMode) editMode.style.display = "none";
    });

    const btnEditToggle = document.getElementById("btnEditToggle");
    const groupAksiEdit = document.getElementById("groupAksiEdit");
    if (btnEditToggle) btnEditToggle.style.setProperty("display", "inline-block", "important");
    if (groupAksiEdit) groupAksiEdit.style.setProperty("display", "none", "important");

    const successPopup = document.getElementById("successPopup");
    if (successPopup) {
        const popupText = successPopup.querySelector("span");
        if (popupText) popupText.innerText = "Data profil berhasil diperbarui!";
        
        successPopup.classList.add("show");
        setTimeout(() => {
            successPopup.classList.remove("show");
        }, 3000);
    }
};

document.addEventListener("DOMContentLoaded", function () {
    const photoBox = document.querySelector('.photo-box');
    const inputFileFoto = document.getElementById('inputFileFoto');
    const formFotoMahasiswa = document.getElementById('formFotoMahasiswa');

    if (photoBox && inputFileFoto) {
        photoBox.addEventListener('click', function () {
            inputFileFoto.click();
        });

        inputFileFoto.addEventListener('change', function () {
            if (this.files && this.files[0]) {
                if (this.files[0].size > 1 * 1024 * 1024) {
                    alert("Ukuran file terlalu besar! Maksimal adalah 1 MB.");
                    this.value = "";
                    return;
                }
                formFotoMahasiswa.submit();
            }
        });
    }
});