<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>@yield('title') · PinjamLab</title>
    <link rel="icon" href="{{ asset('favicon.svg') }}" type="image/svg+xml">
    <link rel="stylesheet" href="{{ asset('css/app.css') }}">
</head>
<body class="guest">
    <aside class="guest-art">
        <p class="brand"><img src="{{ asset('favicon.svg') }}" alt="" width="34" height="34"> PinjamLab</p>
        <div class="scene" id="scene" aria-hidden="true"></div>
        <p class="guest-line">Alat lab untuk praktikum dan proyekmu, dari pengajuan sampai kembali.</p>
    </aside>
    <main class="guest-form">
        <div>@yield('content')</div>
    </main>
    <div class="toasts" id="toasts" role="status" aria-live="polite"></div>
    <script type="module" src="{{ asset('js/pages/auth.js') }}"></script>
</body>
</html>
