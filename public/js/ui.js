// Komponen antarmuka yang dipakai bersama oleh semua halaman.

class SafeHtml {
    constructor(value) { this.value = value; }
    toString() { return this.value; }
}

const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

function toHtml(value) {
    if (value instanceof SafeHtml) return value.value;
    if (Array.isArray(value)) return value.map(toHtml).join('');
    if (value == null || value === false) return '';
    return String(value).replace(/[&<>"']/g, (char) => ESCAPES[char]);
}

/** Template yang otomatis meng-escape setiap nilai untuk mencegah XSS. */
export function html(strings, ...values) {
    return new SafeHtml(strings.reduce((out, part, i) => out + toHtml(values[i - 1]) + part));
}

export function render(element, content) {
    element.innerHTML = toHtml(content);
}

// ---------- Format tanggal ----------

const dateFormat = new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });

/** "2026-12-29" dibaca sebagai tanggal lokal, bukan UTC. */
export function parseDate(value) {
    const [year, month, day] = value.split('-').map(Number);
    return new Date(year, month - 1, day);
}

export function toDateString(date) {
    const pad = (n) => String(n).padStart(2, '0');
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function addDays(date, days) {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}

/** Sisa waktu pengembalian untuk peminjaman yang sedang berjalan. */
export function dueText(loan) {
    if (loan.status !== 'approved') return '';
    const today = new Date();
    const days = Math.round((parseDate(loan.due_date) - addDays(today, 0)) / 86_400_000);
    if (days < 0) return `Terlambat ${-days} hari`;
    return days === 0 ? 'Kembali hari ini' : `${days} hari lagi`;
}

export const formatDate = (value) => dateFormat.format(parseDate(value.slice(0, 10)));

// ---------- State UI: loading, error, empty ----------

export const loadingState = (rows = 5) => html`
    <div class="skeleton" role="status">
        <span class="sr-only">Memuat data…</span>
        ${Array.from({ length: rows }, () => html`<div></div>`)}
    </div>`;

export const emptyState = (title, hint = '') => html`
    <div class="state"><strong>${title}</strong><p>${hint}</p></div>`;

export function renderError(element, error, retry) {
    render(element, html`
        <div class="state state-error" role="alert">
            <strong>Data gagal dimuat</strong>
            <p>${error.message}</p>
            <button class="btn" type="button">Coba lagi</button>
        </div>`);
    element.querySelector('button').addEventListener('click', retry);
}

export function toast(message, type = 'success') {
    const element = document.createElement('div');
    element.className = `toast toast-${type}`;
    element.textContent = message;
    document.getElementById('toasts').append(element);
    setTimeout(() => element.remove(), 4500);
}

export const statusBadge = (loan) => loan.is_overdue
    ? html`<span class="badge badge-overdue">Terlambat</span>`
    : html`<span class="badge badge-${loan.status}">${loan.status_label}</span>`;

/** Tahapan peminjaman: diajukan, disetujui (atau ditolak), dikembalikan. */
export function loanSteps({ status }) {
    const steps = status === 'rejected' ? ['Diajukan', 'Ditolak'] : ['Diajukan', 'Disetujui', 'Dikembalikan'];
    const done = { pending: 1, approved: 2, rejected: 2, returned: 3 }[status];
    return html`<ol class="steps steps-${status}">${steps.map((step, i) => html`
        <li class="${i < done ? 'done' : ''}">${step}</li>`)}</ol>`;
}

// ---------- Form ----------

/** Tombol dinonaktifkan selama permintaan berjalan agar tidak terkirim ganda. */
export async function withBusy(button, task) {
    const label = button.textContent;
    button.disabled = true;
    button.textContent = 'Memproses…';
    try {
        return await task();
    } finally {
        button.disabled = false;
        button.textContent = label;
    }
}

export function clearErrors(form) {
    form.querySelectorAll('.field-error, .form-error').forEach((el) => el.remove());
    form.querySelectorAll('[aria-invalid]').forEach((el) => el.removeAttribute('aria-invalid'));
}

/** Menampilkan error 422 di bawah kolomnya. Sisanya tampil di atas form. */
export function showErrors(form, error) {
    clearErrors(form);
    const general = [];

    for (const [name, messages] of Object.entries(error.errors ?? {})) {
        const input = form.elements[name];
        const field = input?.closest?.('.field');
        if (!field) {
            general.push(messages[0]);
            continue;
        }
        input.setAttribute('aria-invalid', 'true');
        const message = document.createElement('p');
        message.className = 'field-error';
        message.textContent = messages[0];
        field.append(message);
    }

    const hasFieldErrors = form.querySelector('.field-error');
    if (general.length || !hasFieldErrors) {
        const box = document.createElement('p');
        box.className = 'form-error';
        box.setAttribute('role', 'alert');
        box.textContent = general.join(' ') || error.message;
        form.prepend(box);
    }
    (form.querySelector('[aria-invalid]') ?? form.querySelector('.form-error')).scrollIntoView({ block: 'nearest' });
    form.querySelector('[aria-invalid]')?.focus();
}

/**
 * Membuka dialog berisi form. onSubmit yang melempar ApiError membuat
 * dialog tetap terbuka dan menampilkan pesan errornya.
 */
export function openDialog({ title, body, submitLabel = 'Simpan', danger = false, onOpen, onSubmit }) {
    const dialog = document.createElement('dialog');
    render(dialog, html`
        <form novalidate>
            <h2>${title}</h2>
            <div class="dialog-body">${body}</div>
            <div class="dialog-actions">
                <button class="btn" type="button" data-close>${onSubmit ? 'Batal' : 'Tutup'}</button>
                ${onSubmit && html`<button class="btn ${danger ? 'btn-danger' : 'btn-primary'}" type="submit">${submitLabel}</button>`}
            </div>
        </form>`);

    const form = dialog.querySelector('form');
    dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
    dialog.addEventListener('close', () => dialog.remove());
    form.addEventListener('submit', async (event) => {
        event.preventDefault();
        if (!onSubmit) return;
        clearErrors(form);
        try {
            await withBusy(form.querySelector('[type=submit]'), () => onSubmit(form));
            dialog.close();
        } catch (error) {
            showErrors(form, error);
        }
    });

    document.body.append(dialog);
    onOpen?.(form);
    dialog.showModal();
}

export function confirmDialog({ title, message, submitLabel, onConfirm }) {
    openDialog({ title, body: html`<p>${message}</p>`, submitLabel, danger: true, onSubmit: onConfirm });
}

export function debounce(callback, delay = 350) {
    let timer;
    return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => callback(...args), delay);
    };
}
