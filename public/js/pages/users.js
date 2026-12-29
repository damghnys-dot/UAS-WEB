import { api } from '../api.js';
import { createListView } from '../list-view.js';
import { boot } from '../session.js';
import { confirmDialog, html, openDialog, toast } from '../ui.js';

const ROLES = { student: 'Mahasiswa', admin: 'Admin Lab' };

boot(document.getElementById('list'), async (me) => {
    const list = createListView({
        endpoint: '/users',
        columns: ['Nama', 'Email', 'Peran', 'Peminjaman', 'Aksi'],
        cells: (user) => [
            html`<strong>${user.name}</strong>${user.id === me.id && ' (kamu)'}<code>${user.nim}</code>`,
            user.email,
            html`<span class="badge badge-role-${user.role}">${user.role_label}</span>`,
            html`${user.loans_count} kali`,
            html`<div class="actions">
                <button class="btn" type="button" data-action="edit">Ubah</button>
                ${user.id !== me.id && html`<button class="btn btn-danger-quiet" type="button" data-action="remove">Hapus</button>`}
            </div>`,
        ],
        actions: { edit: openForm, remove },
        empty: { title: 'Belum ada pengguna' },
    });

    function openForm(user) {
        openDialog({
            title: user ? 'Ubah pengguna' : 'Tambah pengguna',
            body: html`
                <div class="field">
                    <label for="f-name">Nama lengkap</label>
                    <input id="f-name" name="name" maxlength="255" autocomplete="off" value="${user?.name}">
                </div>
                <div class="field-row">
                    <div class="field">
                        <label for="f-role">Peran</label>
                        <select id="f-role" name="role">${Object.entries(ROLES).map(([value, label]) => html`
                            <option value="${value}" ${value === user?.role ? 'selected' : ''}>${label}</option>`)}</select>
                    </div>
                    <div class="field">
                        <label for="f-nim">NIM (wajib untuk mahasiswa)</label>
                        <input id="f-nim" name="nim" inputmode="numeric" maxlength="20" autocomplete="off" value="${user?.nim}">
                    </div>
                </div>
                <div class="field">
                    <label for="f-email">Email</label>
                    <input id="f-email" name="email" type="email" autocomplete="off" value="${user?.email}">
                </div>
                <div class="field">
                    <label for="f-password">${user ? 'Kata sandi baru (kosongkan bila tidak diganti)' : 'Kata sandi (minimal 8 karakter)'}</label>
                    <input id="f-password" name="password" type="password" autocomplete="new-password">
                </div>`,
            async onSubmit(form) {
                const { message } = await api(user ? `/users/${user.id}` : '/users', {
                    method: user ? 'PUT' : 'POST',
                    body: Object.fromEntries(new FormData(form)),
                });
                toast(message);
                list.load();
            },
        });
    }

    function remove(user) {
        confirmDialog({
            title: 'Hapus pengguna?',
            message: `Akun ${user.name} (${user.email}) akan dihapus permanen.`,
            submitLabel: 'Hapus',
            async onConfirm() {
                await api(`/users/${user.id}`, { method: 'DELETE' });
                toast('Pengguna berhasil dihapus.');
                list.load();
            },
        });
    }

    document.getElementById('create').addEventListener('click', () => openForm());
    list.load();
}, { role: 'admin' });
