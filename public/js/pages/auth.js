import { api, token } from '../api.js';
import { scene } from '../drawings.js';
import { clearErrors, render, showErrors, toast, withBusy } from '../ui.js';

if (token.get()) location.replace('/dashboard');
if (new URLSearchParams(location.search).has('expired')) toast('Sesi berakhir. Silakan masuk kembali.', 'error');

render(document.getElementById('scene'), scene());

const form = document.getElementById('auth-form');

form.addEventListener('submit', async (event) => {
    event.preventDefault();
    clearErrors(form);
    try {
        const { data } = await withBusy(form.querySelector('[type=submit]'), () => api(form.dataset.endpoint, {
            method: 'POST',
            body: Object.fromEntries(new FormData(form)),
        }));
        token.set(data.token);
        location.replace('/dashboard');
    } catch (error) {
        showErrors(form, error);
    }
});
