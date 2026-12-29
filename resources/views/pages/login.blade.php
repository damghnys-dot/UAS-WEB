@extends('layouts.guest')
@section('title', 'Masuk')

@section('content')
    <h1>Masuk</h1>
    <p class="muted">Pinjam alat laboratorium dan pantau pengembaliannya.</p>
    <form id="auth-form" data-endpoint="/login" novalidate>
        <div class="field">
            <label for="email">Email</label>
            <input id="email" name="email" type="email" autocomplete="username" required>
        </div>
        <div class="field">
            <label for="password">Kata sandi</label>
            <input id="password" name="password" type="password" autocomplete="current-password" required>
        </div>
        <button class="btn btn-primary btn-block" type="submit">Masuk</button>
    </form>
    <p class="muted">Belum punya akun? <a href="/register">Daftar sebagai mahasiswa</a></p>
@endsection
