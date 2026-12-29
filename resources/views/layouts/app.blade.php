@php
    // Format: [label, ikon, peran yang boleh melihat (null = semua)]
    $menu = [
        'dashboard' => ['Dashboard', 'M4 13h6V4H4zM14 20h6v-9h-6zM4 20h6v-3H4zM14 7h6V4h-6z', null],
        'items' => ['Alat', 'M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3M7.5 14h9', null],
        'categories' => ['Kategori', 'M4 4h7l9 9-7 7-9-9zM8 8h.01', 'admin'],
        'loans' => ['Peminjaman', 'M8 4H5v17h14V4h-3M8 3h8v4H8zM8 12h8M8 16h5', null],
        'users' => ['Pengguna', 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2M16 3.5a4 4 0 0 1 0 7M22 21v-2a5 5 0 0 0-4-4.9', 'admin'],
    ];
@endphp
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>@yield('title') · PinjamLab</title>
    <link rel="icon" href="{{ asset('favicon.svg') }}" type="image/svg+xml">
    <link rel="stylesheet" href="{{ asset('css/app.css') }}">
    <script>
        // Cegah kerangka halaman sempat terlihat sebelum pengguna login.
        if (!localStorage.getItem('pinjamlab.token')) location.replace('/login');
        // Peran terakhir dipakai agar menu tidak berkedip. Dipastikan ulang lewat GET /api/me.
        document.documentElement.dataset.userRole = localStorage.getItem('pinjamlab.role') ?? '';
    </script>
</head>
<body>
    <a class="skip-link" href="#main">Lewati ke konten</a>
    <div class="shell">
        <header class="sidebar">
            <a class="brand" href="/dashboard"><img src="{{ asset('favicon.svg') }}" alt="" width="34" height="34"> PinjamLab</a>
            <nav aria-label="Navigasi utama">
                @foreach ($menu as $route => [$label, $icon, $role])
                    <a href="/{{ $route }}" @if ($role) data-role="{{ $role }}" @endif @if (request()->routeIs($route)) aria-current="page" @endif>
                        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="{{ $icon }}"/></svg>{{ $label }}
                    </a>
                @endforeach
            </nav>
            <div class="account">
                <div><strong id="user-name">&nbsp;</strong><span id="user-role">&nbsp;</span></div>
                <button class="btn" type="button" id="logout">Keluar</button>
            </div>
        </header>
        <main id="main" class="content">
            @yield('content')
        </main>
    </div>
    <div class="toasts" id="toasts" role="status" aria-live="polite"></div>
    @yield('script')
</body>
</html>
