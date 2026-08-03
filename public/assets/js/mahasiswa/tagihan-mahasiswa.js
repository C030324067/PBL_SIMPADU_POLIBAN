/* ==========================================================================
   SIAKAD - LOGIKA HALAMAN TAGIHAN MAHASISWA (SINKRONISASI API TERPUSAT /me)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {
    const BASE_URL = "https://admin4e06.vps-poliban.my.id";
    const token = localStorage.getItem('token');

    // 1. INISIALISASI ELEMEN UTAMA DOM (Sesuai ID di file blade kamu)
    const profileToggle = document.getElementById('profileToggle');
    const profilePopup = document.getElementById('profilePopup');
    const toggleBtn = document.getElementById('toggleBtn'); // Menggunakan id asli dari blade kamu
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('overlay');
    const dropdownMenus = document.querySelectorAll(".menu-dropdown");

    // Proteksi Halaman Jikalau Token Hilang
    if (!token) {
        window.location.href = "/login";
        return;
    }

    // Jalankan request data akun tunggal yang sedang aktif login
    ambilDataTagihanTerpusatAPI(BASE_URL, token);

    /* ==========================================================================
       A. INTERAKSI UI (SIDEBAR & POPUP)
       ========================================================================== */
    if (profileToggle && profilePopup && overlay) {
        profileToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = profilePopup.classList.toggle('show');
            if (isOpen) overlay.classList.add('show');
            else overlay.classList.remove('show');
        });
    }

    if (toggleBtn && sidebar) {
        toggleBtn.addEventListener('click', (e) => {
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
        dropdownMenus.forEach(menu => {
            if (!menu.contains(e.target)) menu.classList.remove("active");
        });
    });

    /* ==========================================================================
       B. AMBIL DATA API TERPUSAT & RENDER KARTU TAGIHAN
       ========================================================================== */
    async function ambilDataTagihanTerpusatAPI(baseUrl, userToken) {
        const gridContainer = document.getElementById('billingGridContainer');
        if (!gridContainer) return;

        try {
            // MENEMBAK KE ENDPOINT TERPUSAT /me
            const response = await fetch(`${baseUrl}/api/akademik/users/me`, {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${userToken}`,
                    'Accept': 'application/json',
                    'Content-Type': 'application/json'
                }
            });

            const result = await response.json();
            // Antisipasi variasi pembungkusan data dari response API
            const user = result.data || result;

            if (response.ok && user) {
                // Ekstraksi Variabel Utama langsung dari data user yang login
                const namaMhs = user.name || user.nama || "Nama Mahasiswa";
                const nimMhs = user.nomor_identitas || user.nim || "-";
                const prodiMhs = user.prodi?.nama_prodi || user.nama_prodi || "D3 Teknik Informatika";
                const kelasMhs = user.kelas || "TI 4D"; 
                const semesterMhs = user.semester_sekarang || "4";
                
                // Deteksi Otomatis Beasiswa KIP
                const jalurMasuk = String(user.jalur_pendaftaran || user.jalur_masuk || '').toUpperCase();
                const isKIPMahasiswa = jalurMasuk.includes("KIP") || user.is_kip === 1 || user.isKIP === true;

                // Mengambil data nominal ukt asli (default jika kosong: 2.500.000)
                const nominalUKTAsli = parseInt(user.nominal_ukt || 2500000);

                // Status Pembayaran dari Admin kelompok 4
                const statusPembayaranDariAdmin = "BELUM_BAYAR"; 

                // Hitung total wajib bayar berdasarkan KIP atau status verifikasi
                let totalWajibBayar = nominalUKTAsli;
                if (isKIPMahasiswa || statusPembayaranDariAdmin === "LUNAS") {
                    totalWajibBayar = 0;
                }

                // 1. Sinkronisasi Data Profil Sidebar & Popup secara Realtime (Menghapus tanda "-")
                const textHeaders = document.querySelectorAll(".profile-text h4, .profile-text-popup h4");
                const textSubHeaders = document.querySelectorAll(".profile-text p, .profile-text-popup p");
                textHeaders.forEach(el => el.innerText = namaMhs);
                textSubHeaders.forEach(el => el.innerText = nimMhs);

                // Update Info Program Studi & Semester di dalam Popup Box
                const infoAkademikPopup = document.querySelectorAll(".popup-academic-info .academic-item span");
                if (infoAkademikPopup.length >= 2) {
                    infoAkademikPopup[0].innerText = prodiMhs;
                    infoAkademikPopup[1].innerText = `Semester ${semesterMhs} (${semesterMhs % 2 === 0 ? 'Genap' : 'Ganjil'})`;
                }

                // 2. Set foto profil live jika tersimpan di localStorage
                const avatarImages = document.querySelectorAll('.avatar img, .avatar.small img');
                const fotoLama = localStorage.getItem('foto_mahasiswa_live');
                if (fotoLama && avatarImages) {
                    avatarImages.forEach(img => img.src = fotoLama);
                }

                // Tentukan tombol atau badge di bagian footer kartu tagihan
                let footerBagian = '';
                if (isKIPMahasiswa) {
                    footerBagian = `<div class="status-badge status-lunas" style="background:#dcfce7; color:#15803d; padding:8px 16px; border-radius:50px; font-weight:600;"><i class="fa-solid fa-circle-check"></i> Terbayar (Beasiswa KIP-K)</div>`;
                } else if (statusPembayaranDariAdmin === "LUNAS") {
                    footerBagian = `<div class="status-badge status-lunas" style="background:#dcfce7; color:#15803d; padding:8px 16px; border-radius:50px; font-weight:600;"><i class="fa-solid fa-circle-check"></i> Terbayar (Diverifikasi Admin Kelompok 4)</div>`;
                } else {
                    footerBagian = `<button class="btn-bayar-utama" id="btnPetunjukBayar" style="background:#0284c7; color:white; border:none; padding:10px 20px; border-radius:8px; cursor:pointer; font-weight:600; font-family:'Manrope',sans-serif;"><i class="fa-solid fa-circle-info"></i> Petunjuk Pembayaran</button>`;
                }

                // Render Komponen Kartu Tagihan Asli kamu ke dalam HTML container
                gridContainer.innerHTML = `
                <div class="billing-card" style="width: 100%; max-width: 650px; margin: 0 auto; background: white; padding: 25px; border-radius: 12px; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1); font-family: 'Manrope', sans-serif;">
                    <div class="billing-header" style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 20px;">
                        <div class="student-info" style="text-align: left;">
                            <h4 style="margin:0; font-size:18px; color:#1e293b; font-weight: 700;">${namaMhs}</h4>
                            <p style="margin:4px 0 0 0; color:#64748b; font-size:14px;">NIM: ${nimMhs} &bull; ${kelasMhs}</p>
                        </div>
                        ${isKIPMahasiswa 
                            ? `<div class="badge badge-beasiswa" style="background:#eff6ff; color:#1d4ed8; padding:6px 12px; border-radius:6px; font-weight:600; font-size:13px;"><i class="fa-solid fa-award"></i> KIP-Kuliah</div>` 
                            : `<div class="badge badge-reguler" style="background:#f8fafc; color:#475569; padding:6px 12px; border-radius:6px; font-weight:600; font-size:13px;"><i class="fa-solid fa-user"></i> Reguler</div>`
                        }
                    </div>
                    
                    <div class="billing-body" style="display:flex; flex-direction:column; gap:14px; margin-bottom:20px;">
                        <div class="bill-item" style="display:flex; justify-content:space-between; font-size:15px;">
                            <span class="bill-label" style="color:#64748b;">Program Studi</span>
                            <span class="bill-value" style="font-weight:600; color:#1e293b;">${prodiMhs}</span>
                        </div>
                        <div class="bill-item" style="display:flex; justify-content:space-between; font-size:15px;">
                            <span class="bill-label" style="color:#64748b;">UKT Semester ${semesterMhs}</span>
                            <span class="bill-value" style="font-weight:600; color:#1e293b;">Rp ${nominalUKTAsli.toLocaleString('id-ID')}</span>
                        </div>
                        ${isKIPMahasiswa ? `
                            <div class="bill-item discount-row" style="display:flex; justify-content:space-between; font-size:15px; color:#dc2626; background:#fef2f2; padding:8px; border-radius:6px;">
                                <span class="bill-label"><i class="fa-solid fa-tags"></i> Potongan Subsidi KIP-K</span>
                                <span class="bill-value">- Rp ${nominalUKTAsli.toLocaleString('id-ID')}</span>
                            </div>
                        ` : ''}
                    </div>
                    
                    <hr style="border:0; border-top:1px solid #e2e8f0; margin:20px 0;">

                    <div class="billing-footer" style="display:flex; justify-content:space-between; align-items:center;">
                        <div class="total-area" style="text-align: left;">
                            <span style="font-size:13px; color:#64748b;">Total Tagihan:</span>
                            <h3 style="margin:4px 0 0 0; font-size:22px; font-weight: 700; color:${totalWajibBayar > 0 ? '#dc2626' : '#16a34a'};">Rp ${totalWajibBayar.toLocaleString('id-ID')}</h3>
                        </div>
                        ${footerBagian}
                    </div>
                </div>
                `;

                // Re-bind Event Listener untuk Tombol Petunjuk Pembayaran yang baru di-render
                const tombolPetunjuk = document.getElementById("btnPetunjukBayar");
                if (tombolPetunjuk) {
                    tombolPetunjuk.addEventListener("click", () => {
                        alert(
                            "ALUR PEMBAYARAN MANUAL SIAKAD:\n\n" +
                            "1. Silakan datang ke Bagian Keuangan/Akademik (Loket Kelompok 4).\n" +
                            "2. Sebutkan NIM Anda: " + nimMhs + " dan lakukan pembayaran tunai.\n" +
                            "3. Pastikan Admin Akademik memperbarui status pembayaran Anda di sistem.\n" +
                            "4. Setelah diverifikasi Admin, halaman ini akan otomatis berubah menjadi Terbayar."
                        );
                    });
                }
            } else {
                gridContainer.innerHTML = `<div style="text-align:center; color:red; padding:20px;">Gagal memuat profil akun atau sesi Anda telah berakhir.</div>`;
            }
        } catch (error) {
            console.error("Gagal memuat rincian tagihan via API /me:", error);
            gridContainer.innerHTML = `<div style="text-align:center; color:red; padding:20px;">Terjadi gangguan jaringan saat menghubungi VPS Server.</div>`;
        }
    }
});