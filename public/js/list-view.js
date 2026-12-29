import { api } from './api.js';
import { debounce, emptyState, html, loadingState, render, renderError } from './ui.js';

/**
 * Daftar data dengan pencarian, filter, dan paginasi tanpa reload.
 *
 * @param {object} options
 * @param {string} options.endpoint   contoh: "/items"
 * @param {string[]} [options.columns]  judul kolom, untuk tampilan tabel
 * @param {(row: object) => any[]} [options.cells]  isi tiap kolom untuk satu baris
 * @param {(row: object) => any} [options.card]  isi satu kartu, pengganti columns dan cells
 * @param {string} [options.layout]  class pembungkus kartu
 * @param {number} [options.perPage]
 * @param {Record<string, (row: object, button: HTMLElement) => void>} options.actions  dipetakan ke atribut data-action
 */
export function createListView({ endpoint, columns, cells, card, layout, perPage = 10, actions, empty }) {
    const container = document.getElementById('list');
    const filters = document.getElementById('filters');
    let page = 1;
    let controller;
    let rows = new Map();

    // Filter dapat diisi dari URL, misalnya /loans?status=pending.
    for (const [name, value] of new URLSearchParams(location.search)) {
        const input = filters.elements[name];
        if (!input) continue;
        if (input.type === 'checkbox') input.checked = value === '1';
        else input.value = value;
    }

    async function load() {
        // Batalkan permintaan lama agar hasil usang tidak menimpa yang terbaru.
        controller?.abort();
        controller = new AbortController();
        const { signal } = controller;
        const params = Object.fromEntries(new FormData(filters));

        // Muat pertama memakai skeleton; berikutnya data lama diredupkan agar halaman tidak melompat.
        if (rows.size) container.setAttribute('aria-busy', 'true');
        else render(container, loadingState());

        try {
            const result = await api(endpoint, { params: { ...params, page, per_page: perPage }, signal });
            // Halaman terakhir bisa kosong setelah baris terakhirnya dihapus.
            if (!result.data.length && page > 1) {
                page = result.meta.last_page;
                return load();
            }
            show(result, Object.values(params).some(Boolean));
            container.removeAttribute('aria-busy');
        } catch (error) {
            if (signal.aborted) return;
            rows = new Map();
            container.removeAttribute('aria-busy');
            renderError(container, error, load);
        }
    }

    function show({ data, meta }, filtered) {
        rows = new Map(data.map((row) => [String(row.id), row]));

        if (!data.length) {
            render(container, filtered
                ? emptyState('Tidak ada hasil', 'Coba kata kunci atau filter lain.')
                : emptyState(empty.title, empty.hint));
            return;
        }

        render(container, html`
            ${card ? cards(data) : table(data)}
            <nav class="pagination" aria-label="Paginasi">
                <span>${meta.from}–${meta.to} dari ${meta.total}</span>
                <button class="btn" type="button" data-page="${page - 1}" ${page <= 1 ? 'disabled' : ''}>Sebelumnya</button>
                <button class="btn" type="button" data-page="${page + 1}" ${page >= meta.last_page ? 'disabled' : ''}>Berikutnya</button>
            </nav>`);
    }

    const cards = (data) => html`
        <div class="${layout}">${data.map((row) => html`<article data-id="${row.id}">${card(row)}</article>`)}</div>`;

    const table = (data) => html`
        <table>
            <thead><tr>${columns.map((name) => html`<th scope="col">${name}</th>`)}</tr></thead>
            <tbody>${data.map((row) => html`
                <tr data-id="${row.id}">
                    ${cells(row).map((cell, i) => html`<td data-label="${columns[i]}">${cell}</td>`)}
                </tr>`)}
            </tbody>
        </table>`;

    container.addEventListener('click', (event) => {
        const button = event.target.closest('button');
        if (button?.dataset.page) {
            page = Number(button.dataset.page);
            load();
        } else if (button?.dataset.action) {
            actions[button.dataset.action](rows.get(button.closest('[data-id]').dataset.id), button);
        }
    });

    const reset = () => { page = 1; load(); };
    const resetLater = debounce(reset);
    filters.addEventListener('submit', (event) => { event.preventDefault(); reset(); });
    filters.addEventListener('input', (event) => (event.target.type === 'search' ? resetLater() : reset()));

    return { load, reset };
}
