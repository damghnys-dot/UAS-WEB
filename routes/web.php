<?php

use Illuminate\Support\Facades\Route;

// Rute web hanya mengirim kerangka halaman. Semua data diambil JavaScript dari /api.
Route::redirect('/', '/dashboard');

Route::view('/login', 'pages.login')->name('login');
Route::view('/register', 'pages.register')->name('register');
Route::view('/dashboard', 'pages.dashboard')->name('dashboard');
Route::view('/items', 'pages.items')->name('items');
Route::view('/categories', 'pages.categories')->name('categories');
Route::view('/loans', 'pages.loans')->name('loans');
Route::view('/users', 'pages.users')->name('users');
