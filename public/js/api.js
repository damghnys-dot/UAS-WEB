// Satu-satunya pintu komunikasi dengan API Laravel.

const TOKEN_KEY = 'pinjamlab.token';

export const token = {
    get: () => localStorage.getItem(TOKEN_KEY),
    set: (value) => localStorage.setItem(TOKEN_KEY, value),
    clear: () => localStorage.removeItem(TOKEN_KEY),
};

export class ApiError extends Error {
    constructor(message, status = 0, errors = {}) {
        super(message);
        this.status = status; // 0 berarti server tidak terjangkau
        this.errors = errors; // error per kolom dari validasi 422
    }
}

export async function api(path, { method = 'GET', params = {}, body, signal } = {}) {
    const url = new URL(`/api${path}`, location.origin);
    for (const [key, value] of Object.entries(params)) {
        if (value !== '' && value != null) url.searchParams.set(key, value);
    }

    const headers = { Accept: 'application/json' };
    if (body) headers['Content-Type'] = 'application/json';
    if (token.get()) headers.Authorization = `Bearer ${token.get()}`;

    let response;
    try {
        response = await fetch(url, { method, headers, signal, body: body && JSON.stringify(body) });
    } catch (error) {
        if (error.name === 'AbortError') throw error;
        throw new ApiError('Tidak dapat terhubung ke server. Periksa koneksi lalu coba lagi.');
    }

    if (response.status === 204) return null;

    const payload = await response.json().catch(() => ({}));
    if (response.ok) return payload;

    // Token kedaluwarsa atau dicabut: kembali ke halaman login.
    if (response.status === 401 && token.get()) {
        token.clear();
        location.replace('/login?expired=1');
    }

    throw new ApiError(payload.message ?? 'Terjadi kesalahan pada server.', response.status, payload.errors);
}
