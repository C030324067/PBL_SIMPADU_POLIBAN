// =========================
// TOGGLE PASSWORD
// =========================
const togglePassword = document.getElementById("togglePassword");
const password = document.getElementById("password");

togglePassword.addEventListener("click", function () {
    if (password.type === "password") {
        password.type = "text";
        togglePassword.innerHTML = '<i class="fa-solid fa-eye-slash"></i>';
    } else {
        password.type = "password";
        togglePassword.innerHTML = '<i class="fa-solid fa-eye"></i>';
    }
});

// =========================
// LOGIN FUNCTION (FIXED & ROUTE INTEGRATED)
// =========================
const BASE_URL = "https://admin4e06.vps-poliban.my.id"; 

const loginBtn = document.querySelector(".login-btn");
const warningBox = document.getElementById("warningBox");

loginBtn.addEventListener("click", async function (e) {
    e.preventDefault(); 

    const email = document.getElementById("email").value;
    const pass = document.getElementById("password").value;

    if (!email || !pass) {
        warningBox.innerText = "Email dan password tidak boleh kosong!";
        warningBox.style.display = "block";
        return; 
    }

    try {
        loginBtn.innerHTML = "Loading...";
        loginBtn.disabled = true;

        const response = await fetch(`${BASE_URL}/api/akademik/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email: email, password: pass })
        });

        const data = await response.json();

        if (response.ok) {
            warningBox.style.display = "none";
            console.log("Data dari server Kelompok 1:", data);

            // Simpan token ke localStorage
            localStorage.setItem('token', data.token);

            // KUNCI PERBAIKAN: Ambil string role & ubah ke text string biasa agar mudah dicek
            // JSON.stringify membuat pengecekan role lebih aman baik formatnya array objek maupun array teks biasa
            const rolesString = JSON.stringify(data.roles || data.user?.roles || "").toLowerCase();

            alert("Login Berhasil!");

            // 1. JIKA DIA ADALAH ADMIN MAHASISWA
            if (rolesString.includes('admin_mahasiswa') || rolesString.includes('admin')) {
                localStorage.setItem('userRole', 'admin');
                window.location.href = "/dashboard-admin"; // Mengarah ke rute yang baru kita buat di atas
            }
            // 2. JIKA DIA ADALAH MAHASISWA BIASA
            else if (rolesString.includes('mahasiswa')) {
                localStorage.setItem('userRole', 'mahasiswa');
                
                // DIALIKKAN KE RUTE BARU YANG KAMU DAFTARKAN DI WEB.PHP LARAVEL:
                window.location.href = "/dashboard-mahasiswa"; 
            } 
            else {
                alert("Role Anda tidak memiliki akses ke sistem ini!");
            }

        } else {
            warningBox.innerText = data.message || "Email atau password salah!";
            warningBox.style.display = "block";
        }

    } catch (error) {
        console.error("Error API:", error);
        warningBox.innerText = "Gagal terhubung ke server! Pastikan API berjalan.";
        warningBox.style.display = "block";
    } finally {
        loginBtn.innerHTML = "Login"; 
        loginBtn.disabled = false;
    }
});

// =========================
// FORGOT PASSWORD POPUP
// =========================
const forgotLink = document.getElementById("forgotLink");
const forgotPopup = document.getElementById("forgotPopup");
const closeForgot = document.getElementById("closeForgot");

if (forgotLink && forgotPopup) {
    forgotLink.addEventListener("click", function (e) {
        e.preventDefault();
        forgotPopup.classList.add("show");
    });

    closeForgot.addEventListener("click", function () {
        forgotPopup.classList.remove("show");
    });

    forgotPopup.addEventListener("click", function (e) {
        if (e.target === forgotPopup) {
            forgotPopup.classList.remove("show");
        }
    });
}

// =========================
// RESET PASSWORD
// =========================
const resetBtn = document.getElementById("resetBtn");
if (resetBtn) {
    resetBtn.addEventListener("click", function () {
        alert("Link reset password berhasil dikirim!");
        if (forgotPopup) forgotPopup.classList.remove("show");
    });
}