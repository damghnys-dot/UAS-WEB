// Ilustrasi alat (SVG) yang dipilih dari nama alat atau kategorinya.

import { html } from './ui.js';

const shadow = (x, y, w, h, r = 6) => html`<rect x="${x + 5}" y="${y + 6}" width="${w}" height="${h}" rx="${r}" fill="#0b2a52" opacity=".45"/>`;
const pins = (x, y, count, gap = 7) => Array.from({ length: count }, (_, i) => html`<rect x="${x + i * gap}" y="${y}" width="4" height="4" fill="#e9c65b"/>`);
const holes = (points, fill = '#fff') => points.map(([x, y]) => html`<circle cx="${x}" cy="${y}" r="3" fill="${fill}"/>`);

const board = (color, dark, extra) => html`
    ${shadow(26, 20, 108, 70)}
    <rect x="26" y="20" width="108" height="70" rx="6" fill="${color}"/>
    <path d="M44 74h30l10-12h20M60 34v14l12 8" fill="none" stroke="${dark}" stroke-width="2"/>
    <rect x="50" y="23" width="78" height="8" rx="1" fill="#1b2430"/>${pins(53, 25, 11)}
    <rect x="62" y="79" width="66" height="8" rx="1" fill="#1b2430"/>${pins(65, 81, 9)}
    ${extra}`;

const DRAWINGS = {
    arduino: board('#12858b', '#0c6469', html`
        <rect x="18" y="32" width="26" height="20" rx="2" fill="#c9d1d8"/><rect x="18" y="32" width="26" height="5" rx="2" fill="#eef2f5"/>
        <rect x="20" y="66" width="22" height="16" rx="2" fill="#1b2430"/>
        <rect x="78" y="50" width="46" height="13" rx="2" fill="#1b2430"/>${pins(81, 46, 6)}${pins(81, 63, 6)}
        <circle cx="54" cy="44" r="5" fill="#e4572e"/>`),
    esp: html`
        ${shadow(30, 28, 100, 54)}
        <rect x="30" y="28" width="100" height="54" rx="5" fill="#222b38"/>${pins(37, 31, 13)}${pins(37, 75, 13)}
        <rect x="78" y="38" width="38" height="34" rx="2" fill="#c9d1d8"/><rect x="78" y="38" width="38" height="8" rx="2" fill="#eef2f5"/>
        <path d="M121 40h5v7h-5v7h5v7h-5v7h5" fill="none" stroke="#e9c65b" stroke-width="2"/>
        <rect x="24" y="46" width="18" height="18" rx="3" fill="#c9d1d8"/>
        <rect x="52" y="48" width="16" height="14" rx="1" fill="#0d131b"/><circle cx="48" cy="70" r="2.5" fill="#ff5a4d"/>`,
    raspberry: board('#2f8f57', '#1f6e40', html`
        <rect x="116" y="32" width="26" height="17" rx="2" fill="#c9d1d8"/><rect x="116" y="53" width="26" height="17" rx="2" fill="#c9d1d8"/>
        <rect x="120" y="36" width="22" height="9" fill="#2b6fd0"/><rect x="120" y="57" width="22" height="9" fill="#2b6fd0"/>
        <rect x="66" y="42" width="26" height="26" rx="2" fill="#aeb8c1"/><rect x="66" y="42" width="26" height="6" rx="2" fill="#dfe5ea"/>
        <rect x="36" y="46" width="20" height="16" rx="1" fill="#1b2430"/>${holes([[33, 83], [33, 27]])}`),
    temperature: html`
        ${shadow(54, 12, 52, 66)}
        <path d="M62 78v24M74 78v24M86 78v24M98 78v24" stroke="#c9d1d8" stroke-width="3"/>
        <rect x="54" y="12" width="52" height="66" rx="5" fill="#fff"/><rect x="54" y="12" width="52" height="8" rx="4" fill="#dfe8f2"/>
        ${[28, 38, 48, 58].map((y) => [62, 73, 84].map((x) => html`<rect x="${x}" y="${y}" width="8" height="6" rx="1" fill="#93a6bb"/>`))}`,
    ultrasonic: html`
        ${shadow(20, 26, 120, 54)}
        <path d="M66 80v20M75 80v20M84 80v20M93 80v20" stroke="#c9d1d8" stroke-width="3"/>
        <rect x="20" y="26" width="120" height="54" rx="5" fill="#2b6fd0"/>
        ${[48, 112].map((x) => html`<circle cx="${x}" cy="53" r="23" fill="#c9d1d8"/><circle cx="${x}" cy="53" r="17" fill="#39434f"/><circle cx="${x - 4}" cy="48" r="7" fill="#5c6875"/>`)}
        <rect x="74" y="38" width="12" height="7" rx="3" fill="#eef2f5"/>`,
    relay: html`
        ${shadow(18, 24, 124, 62)}
        <rect x="18" y="24" width="124" height="62" rx="5" fill="#b8322a"/>
        ${[24, 53, 82, 111].map((x) => html`<rect x="${x}" y="28" width="25" height="14" rx="1" fill="#2f9e6a"/><circle cx="${x + 7}" cy="35" r="3" fill="#dfe5ea"/><circle cx="${x + 18}" cy="35" r="3" fill="#dfe5ea"/>
            <rect x="${x}" y="46" width="25" height="27" rx="2" fill="#2b6fd0"/><rect x="${x}" y="46" width="25" height="6" rx="2" fill="#5b96ea"/>`)}
        ${pins(56, 78, 7)}`,
    router: html`
        <path d="M40 34V8M120 34V8" stroke="#1b2430" stroke-width="6" stroke-linecap="round"/>
        ${shadow(20, 32, 120, 54, 9)}
        <rect x="20" y="32" width="120" height="54" rx="9" fill="#fff"/><path d="M20 60h120v17a9 9 0 0 1-9 9H29a9 9 0 0 1-9-9z" fill="#dfe8f2"/>
        ${[36, 55, 74, 93].map((x, i) => html`<rect x="${x}" y="65" width="14" height="12" rx="1" fill="${i ? '#1b2430' : '#ffd23f'}"/>`)}
        <circle cx="118" cy="71" r="4" fill="#23b26d"/><path d="M68 50a17 17 0 0 1 24 0M74 54a9 9 0 0 1 12 0" fill="none" stroke="#1d5ca8" stroke-width="3" stroke-linecap="round"/>`,
    switch: html`
        ${shadow(12, 32, 136, 46)}
        <rect x="12" y="32" width="136" height="46" rx="6" fill="#33415a"/><rect x="12" y="32" width="136" height="9" rx="5" fill="#506184"/>
        ${Array.from({ length: 8 }, (_, i) => html`<rect x="${20 + i * 14}" y="52" width="11" height="13" rx="1" fill="#0d131b"/><rect x="${23 + i * 14}" y="46" width="5" height="3" fill="${i % 3 ? '#23d17e' : '#ffd23f'}"/>`)}
        <circle cx="139" cy="58" r="4" fill="#23d17e"/>`,
    crimper: html`
        <g fill="none" stroke-linecap="round" stroke-width="13"><path d="M83 52c-14 12-30 16-52 46M89 54c-6 16-10 24-14 50" stroke="#0b2a52" opacity=".45"/>
        <path d="M78 46C64 58 48 62 26 92M84 48c-6 16-10 24-14 50" stroke="#e4572e"/></g>
        <path d="M70 48 92 12l34 8-6 22-26 18z" fill="#aeb8c1"/><path d="M70 48 92 12l10 2-20 40z" fill="#dfe5ea"/>
        <circle cx="84" cy="47" r="6" fill="#39434f"/><rect x="101" y="25" width="15" height="11" fill="#39434f" transform="rotate(14 108 30)"/>`,
    tester: html`
        ${shadow(30, 14, 46, 82)}${shadow(92, 34, 38, 62)}
        <rect x="30" y="14" width="46" height="82" rx="6" fill="#ffd23f"/><rect x="92" y="34" width="38" height="62" rx="6" fill="#ffd23f"/>
        <path d="M53 14C53-2 111-2 111 34" fill="none" stroke="#dfe5ea" stroke-width="5"/>
        <rect x="38" y="24" width="30" height="62" rx="3" fill="#1b2430"/><rect x="99" y="44" width="24" height="44" rx="3" fill="#1b2430"/>
        ${[32, 41, 50, 59, 68, 77].map((y, i) => html`<circle cx="46" cy="${y}" r="3" fill="${i < 4 ? '#23d17e' : '#506184'}"/><rect x="53" y="${y - 1}" width="9" height="2" fill="#93a6bb"/>`)}
        ${[52, 61, 70, 79].map((y) => html`<circle cx="111" cy="${y}" r="3" fill="#23d17e"/>`)}`,
    multimeter: html`
        ${shadow(48, 6, 62, 96, 10)}
        <rect x="48" y="6" width="62" height="96" rx="10" fill="#ffd23f"/><rect x="54" y="12" width="50" height="84" rx="6" fill="#2a3444"/>
        <rect x="59" y="17" width="40" height="20" rx="2" fill="#c5dfc0"/><text x="95" y="33" text-anchor="end" font-size="16" font-weight="700" font-family="monospace" fill="#1b2430">12.4</text>
        <circle cx="79" cy="59" r="16" fill="#0d131b"/><circle cx="79" cy="59" r="11" fill="#506184"/><path d="M79 59 87 50" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
        <circle cx="66" cy="86" r="4" fill="#0d131b"/><circle cx="79" cy="86" r="4" fill="#0d131b"/><circle cx="92" cy="86" r="4" fill="#e4572e"/>
        <path d="M92 86c0 24 44 20 44-14V32" fill="none" stroke="#e4572e" stroke-width="3"/><rect x="132" y="12" width="8" height="26" rx="3" fill="#e4572e"/>`,
    oscilloscope: html`
        ${shadow(14, 16, 132, 76, 7)}
        <rect x="14" y="16" width="132" height="76" rx="7" fill="#e6ebf1"/><rect x="14" y="16" width="132" height="8" rx="5" fill="#fff"/>
        <rect x="22" y="28" width="76" height="52" rx="3" fill="#0c2230"/>
        <path d="M22 41h76M22 54h76M22 67h76M41 28v52M60 28v52M79 28v52" stroke="#24485a"/>
        <path d="M24 54c6-26 12-26 18 0s12 26 18 0 12-26 18 0 12 26 18 0" fill="none" stroke="#ffd23f" stroke-width="2.5"/>
        ${[[112, 38], [132, 38], [112, 58], [132, 58]].map(([x, y]) => html`<circle cx="${x}" cy="${y}" r="7" fill="#506184"/><path d="M${x} ${y}v-5" stroke="#fff" stroke-width="2"/>`)}
        <circle cx="112" cy="79" r="5" fill="#ffd23f"/><circle cx="132" cy="79" r="5" fill="#2b6fd0"/>`,
    generator: html`
        ${shadow(14, 28, 132, 58, 7)}
        <rect x="14" y="28" width="132" height="58" rx="7" fill="#e6ebf1"/><rect x="22" y="36" width="60" height="24" rx="2" fill="#0c2230"/>
        <path d="M27 54V42h11v12h11V42h11v12h11V42" fill="none" stroke="#23d17e" stroke-width="2.5"/>
        ${[22, 38, 54, 70].map((x) => html`<rect x="${x}" y="67" width="12" height="9" rx="2" fill="#93a6bb"/>`)}
        <circle cx="106" cy="54" r="15" fill="#506184"/><path d="M106 54V42" stroke="#fff" stroke-width="3"/><circle cx="134" cy="46" r="5" fill="#ffd23f"/><circle cx="134" cy="66" r="5" fill="#ffd23f"/>`,
    projector: html`
        ${shadow(16, 26, 128, 60, 10)}
        <rect x="16" y="26" width="128" height="60" rx="10" fill="#fff"/><path d="M16 66h128v10a10 10 0 0 1-10 10H26a10 10 0 0 1-10-10z" fill="#dfe8f2"/>
        <circle cx="106" cy="56" r="24" fill="#33415a"/><circle cx="106" cy="56" r="17" fill="#0c2230"/><circle cx="100" cy="50" r="7" fill="#5b96ea"/>
        ${[38, 45, 52].map((y) => html`<rect x="28" y="${y}" width="38" height="3" rx="1" fill="#93a6bb"/>`)}<circle cx="31" cy="75" r="3" fill="#23b26d"/>`,
    camera: html`
        ${shadow(20, 26, 120, 66, 9)}
        <path d="M58 28l7-14h30l7 14z" fill="#39434f"/><rect x="20" y="26" width="120" height="66" rx="9" fill="#222b38"/><rect x="20" y="42" width="120" height="34" fill="#39434f"/>
        <circle cx="80" cy="59" r="28" fill="#0d131b"/><circle cx="80" cy="59" r="20" fill="#506184"/><circle cx="80" cy="59" r="14" fill="#0c2230"/><circle cx="74" cy="53" r="5" fill="#8db8f3"/>
        <rect x="27" y="20" width="18" height="7" rx="2" fill="#e4572e"/><circle cx="127" cy="34" r="4" fill="#ffd23f"/>`,
    tripod: html`
        <g fill="none" stroke-linecap="round"><path d="M85 40 55 106M85 40v66M85 40l32 66" stroke="#0b2a52" stroke-width="8" opacity=".45"/>
        <path d="M80 34 50 100M80 34v66M80 34l32 66" stroke="#222b38" stroke-width="8"/><path d="M66 65l-8 18M95 65l8 18" stroke="#93a6bb" stroke-width="5"/></g>
        <rect x="72" y="16" width="16" height="24" rx="3" fill="#39434f"/><rect x="58" y="8" width="44" height="10" rx="3" fill="#ffd23f"/><path d="M88 28l26 8" stroke="#222b38" stroke-width="6" stroke-linecap="round"/>`,
    box: html`
        ${shadow(34, 24, 92, 66, 5)}
        <rect x="34" y="24" width="92" height="66" rx="5" fill="#d8a25e"/><rect x="34" y="24" width="92" height="20" rx="5" fill="#ebbd80"/>
        <rect x="72" y="24" width="16" height="66" fill="#f6dcb0"/><rect x="42" y="68" width="22" height="14" rx="1" fill="#fff"/>`,
};

// Diperiksa berurutan, jadi kata yang lebih spesifik ditulis lebih dulu.
const KEYWORDS = [
    [/esp32-?cam|kamera|dslr|webcam/i, 'camera'],
    [/tripod/i, 'tripod'],
    [/esp ?(32|8266)|nodemcu/i, 'esp'],
    [/raspberry/i, 'raspberry'],
    [/arduino|mikrokontroler/i, 'arduino'],
    [/ultrasonik|jarak/i, 'ultrasonic'],
    [/relay/i, 'relay'],
    [/router|jaringan|access point/i, 'router'],
    [/switch|hub/i, 'switch'],
    [/tang|crimping|obeng/i, 'crimper'],
    [/tester/i, 'tester'],
    [/multimeter|alat ukur/i, 'multimeter'],
    [/osiloskop/i, 'oscilloscope'],
    [/generator|catu daya|power supply/i, 'generator'],
    [/proyektor|multimedia/i, 'projector'],
    [/sensor|dht|suhu/i, 'temperature'],
];

const svg = (key) => html`<svg viewBox="0 0 160 112" aria-hidden="true" focusable="false">${DRAWINGS[key]}</svg>`;

/** Mencocokkan nama alat dahulu, lalu kategori. Bila tidak ada, gambar kotak. */
export function drawing(...names) {
    for (const name of names) {
        const match = KEYWORDS.find(([pattern]) => pattern.test(name ?? ''));
        if (match) return svg(match[1]);
    }
    return svg('box');
}

/** Beberapa alat yang ditata di atas alas kerja, untuk halaman masuk dan dashboard. */
export const scene = () => ['oscilloscope', 'arduino', 'multimeter', 'router', 'camera', 'ultrasonic'].map(svg);
