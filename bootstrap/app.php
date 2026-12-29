<?php

use Illuminate\Auth\AuthenticationException;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Request;
use Symfony\Component\HttpKernel\Exception\HttpExceptionInterface;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        $middleware->redirectGuestsTo('/login');
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        $exceptions->shouldRenderJsonWhen(
            fn (Request $request) => $request->is('api/*') || $request->expectsJson(),
        );

        // Seragamkan bentuk error API menjadi {"message": "..."}.
        $exceptions->render(function (AuthenticationException $e, Request $request) {
            if ($request->is('api/*')) {
                return response()->json(['message' => 'Silakan login terlebih dahulu.'], 401);
            }
        });

        $exceptions->render(function (HttpExceptionInterface $e, Request $request) {
            if (! $request->is('api/*')) {
                return null;
            }

            $status = $e->getStatusCode();
            $message = match ($status) {
                403 => 'Anda tidak memiliki izin untuk melakukan aksi ini.',
                404 => 'Data tidak ditemukan.',
                405 => 'Metode HTTP tidak didukung untuk endpoint ini.',
                429 => 'Terlalu banyak percobaan. Coba lagi sebentar lagi.',
                default => $e->getMessage() ?: 'Terjadi kesalahan pada server.',
            };

            return response()->json(['message' => $message], $status, $e->getHeaders());
        });
    })->create();
