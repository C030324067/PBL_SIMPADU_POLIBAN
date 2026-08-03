<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login Mahasiswa</title>
    <link rel="stylesheet" href="{{ asset('assets/css/login.css') }}">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet"href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
</head>
<body>

    <!-- Background -->
    <div class="bg"></div>

    <!-- Login Wrapper -->
    <div class="login-wrapper">

    <div class="login-card">

        <div class="floating-logo-internal">
            <img src="{{ asset('assets/images/logo_poliban.png') }}" alt="Logo Poliban">
        </div>

        <div class="title">
            <h1>Selamat Datang</h1>
            <p>
                Silahkan login untuk melanjutkan
                ke dashboard anda
            </p>
        </div>

        <form onsubmit="return false;">

    <div class="warning-box" id="warningBox">
        Email atau kata sandi salah!
    </div>

    <div class="form-group">
        <input type="email" id="email" placeholder=" " required>
        <label for="email">Masukkan email anda</label>
    </div>

    <div class="form-group password-box">
        <input type="password" id="password" placeholder=" " required>
        <label for="password">Masukkan kata sandi anda</label>
        <span id="togglePassword">
            <i class="fa-solid fa-eye"></i>
        </span>
    </div>

    <div class="forgot">
        <a href="#" id="forgotLink">Lupa Kata sandi ?</a>
    </div>

    <button type="button" class="login-btn">
        Masuk
    </button>

        </form>
    </div>
</div>
           
    <!-- Popup Forgot -->
    <div class="forgot-popup" id="forgotPopup">

        <div class="forgot-content">

            <!-- Header -->
            <div class="forgot-header">

                <h3>Lupa Kata Sandi</h3>

                <i class="fa-solid fa-xmark"
                id="closeForgot"></i>

            </div>

            <p>
                Masukkan email mahasiswa anda untuk
                mendapatkan link reset password.
            </p>

            <!-- Reset Form -->
            <div class="form-group">

                <input
                type="email"
                id="resetEmail"
                placeholder=" "
                required>

                <label for="resetEmail">
                    Email Mahasiswa
                </label>

            </div>

            <!-- Reset Button -->
            <button
            class="reset-btn"
            id="resetBtn">

                Kirim Reset Password

            </button>

        </div>

    </div>

    <script src="{{ asset('assets/js/login.js') }}"></script>
</body>
</html>