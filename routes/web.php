<?php

use Illuminate\Support\Facades\Route;

// ==========================================================================
// RUTE UTAMA & MAHASISWA
// ==========================================================================

// Jadikan halaman Login sebagai pintu utama saat pertama kali web dibuka
Route::get('/', function () {
    return view('login');
})->name('login');

Route::get('/login', function () {
    return view('login');
});

// Halaman-halaman fitur Mahasiswa
Route::get('/dashboard-mahasiswa', function () {
    return view('mahasiswa.dashboard-mahasiswa');
})->name('mahasiswa.dashboard');

Route::get('/data-mahasiswa', function () {
    return view('mahasiswa.data-mahasiswa'); 
})->name('mahasiswa.data');

Route::get('/matakuliah', function () {
    return view('mahasiswa.matakuliah');
})->name('mahasiswa.matakuliah');

Route::get('/presensi', function () {
    return view('mahasiswa.presensi');
})->name('mahasiswa.presensi');

Route::get('/tagihan-mahasiswa', function () {
    return view('mahasiswa.tagihan-mahasiswa'); 
})->name('mahasiswa.tagihan');


// 🛠️ Penjinak Error Form Foto
Route::post('/mahasiswa/update-foto', function () {
    return response()->json(['message' => 'Rute simulasi update foto aktif.']);
})->name('mahasiswa.update-foto');


// ==========================================================================
// RUTE ADMIN
// ==========================================================================
Route::get('/dashboard-admin', function () {
    return view('admin.dashboard-admin'); 
})->name('admin.dashboard');

Route::get('/admin/data-mahasiswa', function () {
    return view('admin.datamahasiswa-admin'); 
})->name('admin.data-mahasiswa');