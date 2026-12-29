import { api, token } from './api.js';
import { html, loadingState, render, renderError } from './ui.js';

const ROLE_KEY = 'pinjamlab.role';

/**
 * Memuat pengguna yang login dan perannya. Elemen ber-atribut data-role
 * ditampilkan atau disembunyikan oleh CSS berdasarkan <html data-user-role>.
 * Ini hanya tampilan. Izin sebenarnya diperiksa Policy di server.
 */
async function startSession() {
    document.getElementById('logout').addEventListener('click', async () => {
        await api('/logout', { method: 'POST' }).catch(() => {});
        token.clear();
        localStorage.removeItem(ROLE_KEY);
        location.replace('/login');
    });

    const { data: user } = await api('/me');
    localStorage.setItem(ROLE_KEY, user.role);
    document.documentElement.dataset.userRole = user.role;
    document.getElementById('user-name').textContent = user.name;
    document.getElementById('user-role').textContent = user.role_label;

    return { ...user, isAdmin: user.role === 'admin' };
}

/** Menjalankan halaman. Bila "role" diisi, halaman hanya untuk peran tersebut. */
export async function boot(container, page, { role } = {}) {
    render(container, loadingState());
    try {
        const user = await startSession();
        if (role && user.role !== role) {
            render(container, html`
                <div class="state">
                    <strong>Halaman ini khusus admin</strong>
                    <p>Akunmu terdaftar sebagai ${user.role_label}, jadi tidak punya akses ke sini.</p>
                    <a class="btn btn-primary" href="/dashboard">Kembali ke dashboard</a>
                </div>`);
            return;
        }
        await page(user);
    } catch (error) {
        renderError(container, error, () => location.reload());
    }
}
