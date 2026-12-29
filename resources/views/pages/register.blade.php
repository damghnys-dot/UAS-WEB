@extends('layouts.guest')
@section('title', 'Daftar')

@section('content')
    <h1>Daftar akun mahasiswa</h1>
    <form id="auth-form" data-endpoint="/register" novalidate>
        <div class="field">
            <label for="name">Nama lengkap</label>
            <input id="name" name="name" autocomplete="name" required>
        </div>
        <div class="field">
            <label for="nim">NIM</label>
            <input id="nim" name="nim" inputmode="numeric" maxlength="20" required>
        </div>
        <div class="field">
            <label for="email">Email</label>
            <input id="email" name="email" type="email" autocomplete="username" required>
        </div>
        <div class="field">
            <label for="password">Kata sandi (minimal 8 karakter)</label>
            <input id="password" name="password" type="password" autocomplete="new-password" required>
        </div>
        <div class="field">
            <label for="password_confirmation">Ulangi kata sandi</label>
            <input id="password_confirmation" name="password_confirmation" type="password" autocomplete="new-password" required>
        </div>
        <button class="btn btn-primary btn-block" type="submit">Daftar</button>
    </form>
    <p class="muted">Sudah punya akun? <a href="/login">Masuk</a></p>
@endsection
