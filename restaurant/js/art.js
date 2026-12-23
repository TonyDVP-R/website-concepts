// All pictures are drawn in code: ikat cloth, the cauldron and the plates.
const seeded = (n = 7) => () => (n = (n * 16807) % 2147483647) / 2147483647
const each = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('')

// Ikat (atlas) cloth: nested almonds with feathered edges, as if the dye ran along the threads
function feather(cx, y0, y1, w, color, pow = 1) {
  const right = [], left = [], n = Math.round((y1 - y0) / 7)
  for (let i = 0; i <= n; i++) {
    const x = w * Math.pow(Math.sin(Math.PI * i / n), pow), y = y0 + (y1 - y0) * i / n, j = i && i < n ? (i % 2 ? 7 : -7) : 0
    right.push(`${(cx + Math.max(0, x + j)).toFixed(1)} ${y.toFixed(1)}`); left.unshift(`${(cx - Math.max(0, x + j)).toFixed(1)} ${y.toFixed(1)}`)
  }
  return `<path d="M${right.join('L')}L${left.join('L')}z" fill="${color}"/>`
}
function ikat(w, h, col = 200, row = 380) {
  let s = `<rect width="${w}" height="${h}" fill="#fff6e6"/>`
  for (let c = -1; c * col < w + col; c++) {
    const cx = c * col + col / 2, flip = c & 1
    s += `<rect x="${c * col}" width="${col}" height="${h}" fill="${flip ? '#008b8f' : '#f7ab1e'}"/>`
    for (let y = (flip ? -row / 2 : 0) - row; y < h + row; y += row) {
      s += feather(cx, y + 6, y + row - 6, 96, flip ? '#fff6e6' : '#a50f2f') + feather(cx, y + 42, y + row - 42, 72, flip ? '#a50f2f' : '#fff6e6') + feather(cx, y + 78, y + row - 78, 50, flip ? '#f7ab1e' : '#1a2b5e') + feather(cx, y + 116, y + row - 116, 29, flip ? '#1a2b5e' : '#008b8f')
      for (const x of [cx - col / 2, cx + col / 2]) s += feather(x, y - 52, y + 52, 20, '#1a2b5e')
    }
  }
  return s
}

const rice = (n, x0, x1, top, bottom, seed = 3) => { const r = seeded(seed); return each(n, () => { const t = r(), x = x0 + (x1 - x0) * t, y = top(t) + (bottom(t) - top(t)) * r(), a = r() * 3.1; return `<path d="M${x.toFixed(1)} ${y.toFixed(1)}l${(Math.cos(a) * 9).toFixed(1)} ${(Math.sin(a) * 5).toFixed(1)}" stroke="${['#fff3cf', '#ffe09a', '#d98f1c', '#fff'][Math.floor(r() * 4)]}"/>` }) }
const garlic = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0-34q4 14 20 20 20 12 12 30Q18 32 0 31T-32 16q-8-18 12-30Q-4-20 0-34z" fill="#fffaf0"/><path d="M4-20q16 8 22 16 8 14 0 22Q14 31 0 31q18-16 4-51z" fill="#e6d3c0"/><path d="M-2-18q-16 20-6 46M0-20v50" stroke="#c9a994" stroke-width="2" fill="none"/></g>`
const meat = (x, y, r = 0, s = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-30-6q4-18 28-16t32 12q4 18-16 22t-34 0q-12-6-10-18z" fill="#8a4422"/><path d="M-28 2q16 10 56 2 0 10-14 13t-34 0q-10-5-8-15z" fill="#5e2a13"/><path d="M-20-10q14-10 32-6" stroke="#c0713f" stroke-width="5" fill="none" stroke-linecap="round"/></g>`
const carrots = (n, x0, x1, y0, y1, seed = 11, len = 34) => { const r = seeded(seed); return each(n, () => { const a = r() * 3.1; return `<path d="M${(x0 + (x1 - x0) * r()).toFixed(1)} ${(y0 + (y1 - y0) * r()).toFixed(1)}l${(Math.cos(a) * len).toFixed(1)} ${(Math.sin(a) * len * 0.5).toFixed(1)}" stroke="${r() > 0.45 ? '#f0761b' : '#ffa437'}"/>` }) }

// The cauldron, seen from slightly above, over a brick hearth
const kazan = `<g>
  <path d="M70 610h760v120H70z" fill="#8c2a1c"/><g fill="#b5402a">${each(3, r => each(9, i => `<rect x="${74 + i * 86 - (r % 2) * 42}" y="${614 + r * 39}" width="80" height="33" rx="3"/>`))}</g>
  <path d="M260 730v-70q0-44 190-44t190 44v70z" fill="#2a0d0a"/><path d="M330 730q-20-50 26-86 0 26 18 34 4-44 46-62-8 40 24 52 14-28 6-46 50 30 40 66 18-6 20-28 40 34 14 70z" fill="#f7701d"/><path d="M380 730q-12-30 16-54 4 20 18 22 6-26 30-38 0 24 18 32 8-10 8-20 26 24 8 58z" fill="#ffd24a"/>
  <path d="M96 330q0 300 354 300t354-300z" fill="#23262b"/><path d="M560 330h244q0 260-260 296 60-120 16-296z" fill="#121417"/><path d="M130 360q14 190 190 244Q176 520 168 360z" fill="#4a4f57"/>
  <path d="M100 372q-70-6-70 40t84 44" fill="none" stroke="#23262b" stroke-width="22"/><path d="M800 372q70-6 70 40t-84 44" fill="none" stroke="#121417" stroke-width="22"/>
  <ellipse cx="450" cy="330" rx="362" ry="76" fill="#3a3f46"/><ellipse cx="450" cy="332" rx="334" ry="62" fill="#0c0d0f"/>
  <path d="M122 336q30-206 328-210t328 210q-40 56-328 56t-328-56z" fill="#f0ae37"/><path d="M500 128q250 24 278 208-40 56-328 56 140-90 50-264z" fill="#d68b1d"/><path d="M160 300q40-140 250-160-150 60-190 190z" fill="#ffd27a"/>
  <g stroke-width="4" stroke-linecap="round">${rice(360, 140, 760, t => 336 - 195 * Math.sin(Math.PI * t) ** 0.6, t => 348 + 34 * Math.sin(Math.PI * t))}</g>
  <g stroke-width="8" stroke-linecap="round">${carrots(46, 210, 660, 200, 350)}</g>
  <path d="M250 262q50-34 92-8-34 24-92 8z" fill="#c4122f"/><path d="M340 252q12-10 20-8" stroke="#2c7a3f" stroke-width="6" stroke-linecap="round" fill="none"/>
  ${meat(360, 220, -8, 1.3)}${meat(560, 236, 14, 1.4)}${meat(474, 178, 4, 1.25)}${meat(640, 306, 20, 1.15)}${meat(270, 320, -12, 1.1)}${garlic(452, 286, 1.7)}${garlic(588, 330, 1.1)}
</g>`
const steam = `<g fill="none" stroke="#fff" stroke-linecap="round" opacity=".6"><path d="M330 110q-40-50 0-96t0-100" stroke-width="16"/><path d="M460 84q-44-54 0-104t0-108" stroke-width="22"/><path d="M590 116q-40-50 0-96t0-90" stroke-width="16"/></g>`

// Cross-section for "how it is built"
const LAYERS = [
  { name: 'Lamb and oil', time: 'First 20 minutes', text: 'Pieces on the bone go into very hot oil until the edges are dark. This is where the colour of the whole pot comes from.' },
  { name: 'Onion', time: '10 more minutes', text: 'Cut into rings and fried until it almost disappears. It sweetens the oil and keeps the meat from sticking.' },
  { name: 'Yellow and red carrot', time: '15 more minutes', text: 'As much carrot as rice, cut by hand into long sticks. A grater would turn it into a paste.' },
  { name: 'Broth and spices', time: '40 minutes', text: 'Water, cumin, barberries, chickpeas. The pot goes quiet and nobody lifts anything.' },
  { name: 'Rice', time: '30 minutes', text: 'Red-streaked rice of the kind grown near Uzgen, washed seven times. It sits on top and is never stirred, so it steams instead of boiling.' },
  { name: 'Whole garlic', time: 'Last 25 minutes', text: 'Whole heads are pressed into the rice and the pot is covered. The cloves come out as soft as butter.' },
]
function section() {
  const r = seeded(5)
  const band = (y0, y1, fill, inner, i) => `<g class="layer" data-i="${i}"><path d="M0 ${y0}h800v${y1 - y0}H0z" fill="${fill}"/>${inner}</g>`
  return `<defs><clipPath id="bowl"><path d="M64 150h672q0 330-336 330T64 150z"/></clipPath></defs>
  <path d="M30 128h740v26q0 354-370 354T30 154z" fill="#23262b"/><path d="M30 128h740v18H30z" fill="#4a4f57"/><path d="M30 190q-40 0-40 34t50 34M770 190q40 0 40 34t-50 34" fill="none" stroke="#23262b" stroke-width="16"/>
  <path d="M64 146h672v6H64z" fill="#0c0d0f"/><g clip-path="url(#bowl)">
  ${band(420, 500, '#e0a02c', each(9, i => meat(170 + i * 58, 446 + (i % 2) * 16, i * 23, 1.05)), 0)}
  ${band(384, 424, '#f3cf86', `<g fill="none" stroke="#fff4d6" stroke-width="5">${each(16, i => `<ellipse cx="${110 + i * 40}" cy="${404 + (i % 3) * 6 - 6}" rx="19" ry="9"/>`)}</g>`, 1)}
  ${band(318, 388, '#e8861f', `<g stroke-width="9" stroke-linecap="round">${carrots(130, 60, 720, 326, 380, 21, 40)}</g>`, 2)}
  ${band(282, 322, '#b5651d', each(34, i => `<circle cx="${80 + i * 19.500}" cy="${(302 + r() * 24 - 12).toFixed(1)}" r="8" fill="${i % 3 ? '#efcf94' : '#a50f2f'}"/>`), 3)}
  ${band(176, 286, '#f6c65a', `<g stroke-width="4" stroke-linecap="round">${rice(420, 60, 736, () => 182, () => 280, 9)}</g>`, 4)}
  </g><g class="layer" data-i="5">${each(5, i => garlic(176 + i * 112, 188 - (i % 2) * 8, 1.25))}</g>`
}

// Plates: cobalt and white, the cotton-flower pattern of everyday Uzbek china
const plate = inner => `<circle cx="150" cy="156" r="132" fill="#1a2b5e" opacity=".18"/><circle cx="150" cy="150" r="132" fill="#1f46b4"/><g fill="#fff">${each(12, i => `<g transform="rotate(${i * 30} 150 150) translate(150 34)"><circle r="8"/><circle cx="-9" cy="5" r="6"/><circle cx="9" cy="5" r="6"/><path d="M0 8l-5 9h10z"/></g>`)}</g><circle cx="150" cy="150" r="131" fill="none" stroke="#e0b23c" stroke-width="3"/><circle cx="150" cy="150" r="96" fill="#fff"/><path d="M150 54a96 96 0 0 1 0 192 110 110 0 0 0 0-192z" fill="#e6ebf6"/>${inner}`
const herbs = (pts, c = '#2c7a3f') => pts.map(([x, y]) => `<path d="M${x} ${y}q8-10 16 0-8 8-16 0z" fill="${c}"/>`).join('')
const DISH = {
  plov: plate(`<ellipse cx="150" cy="152" rx="82" ry="76" fill="#f0ae37"/><path d="M160 76q72 14 72 76t-82 76q70-70 10-152z" fill="#d68b1d"/><g stroke-width="3.500" stroke-linecap="round">${rice(150, 78, 222, t => 152 - 66 * Math.sin(Math.PI * t), t => 152 + 66 * Math.sin(Math.PI * t), 4)}</g><g stroke-width="6" stroke-linecap="round">${carrots(22, 96, 196, 100, 206, 8, 24)}</g>${meat(126, 128, -10)}${meat(176, 142, 24)}${meat(140, 170, 8, 0.9)}${garlic(184, 186, 0.75)}`),
  samsa: plate([[104, 118, 0], [194, 128, 25], [142, 200, -12]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0-46q10 2 44 62 4 12-10 13h-68q-14-1-10-13Q-10-44 0-46z" fill="#c97a22"/><path d="M0-40q6 2 34 52 3 8-6 9h-56q-9-1-6-9Q-6-38 0-40z" fill="#eba23c"/><path d="M-26 14q26-14 52 0M-18 0q18-10 36 0" stroke="#c97a22" stroke-width="3" fill="none"/><g fill="#fff3cf">${each(9, i => `<ellipse cx="${-16 + (i * 13) % 34}" cy="${-14 + (i * 7) % 30}" rx="3.500" ry="2"/>`)}</g></g>`).join('')),
  pumpkin: plate([[106, 116, -8], [196, 134, 18], [140, 200, 6]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-42" y="-32" width="84" height="64" rx="12" fill="#c97a22"/><rect x="-36" y="-27" width="72" height="52" rx="9" fill="#f2b04a"/><path d="M-36-27l72 52M36-27l-72 52" stroke="#c97a22" stroke-width="3"/><circle r="11" fill="#f0761b"/><g fill="#23262b">${each(6, i => `<circle cx="${-24 + i * 10}" cy="${i % 2 ? 14 : -16}" r="2"/>`)}</g></g>`).join('')),
  manty: plate([[106, 112], [192, 112], [106, 192], [192, 192]].map(([x, y]) => `<g transform="translate(${x} ${y})"><circle r="37" fill="#e2cfb4"/><circle cx="-2" cy="-3" r="34" fill="#fbf1de"/><path d="M0 0L-24-18M0 0l24-18M0 0l-26 14M0 0l26 14M0 0v-30M0 0v30" stroke="#cdb491" stroke-width="3" stroke-linecap="round"/><circle r="7" fill="#e2cfb4"/></g>`).join('') + '<path d="M128 150q0-20 22-20t22 20-22 20-22-20z" fill="#fff"/><path d="M134 148q10-12 28-4" stroke="#c4122f" stroke-width="5" fill="none" stroke-linecap="round"/>' + herbs([[92, 150], [196, 150], [142, 100], [146, 200]])),
  lagman: plate(`<circle cx="150" cy="150" r="84" fill="#b52a12"/><path d="M150 66a84 84 0 0 1 0 168 100 100 0 0 0 0-168z" fill="#8c1c0a"/><g fill="none" stroke="#ffe2a3" stroke-width="8" stroke-linecap="round"><path d="M92 150q10-58 70-50t44 62-66 44-34-46 40-30 24 34"/><path d="M104 190q-22-50 16-84M200 108q26 40-6 90M126 216q40 10 70-14" stroke="#f7ca72"/></g>${meat(118, 112, 12, 0.7)}${meat(192, 170, -20, 0.7)}<path d="M168 92l24 8-4 12-24-8zM100 176l22-10 5 11-22 10z" fill="#2c7a3f"/><path d="M200 128l14 18-9 8-14-18z" fill="#f7ab1e"/>${herbs([[140, 142], [150, 198], [108, 142]], '#4aa75a')}`),
  shashlik: plate([-26, 26].map((d, k) => `<g transform="rotate(-24 150 150) translate(0 ${d})"><path d="M34 150h236" stroke="#8b909c" stroke-width="5" stroke-linecap="round"/>${each(5, i => `<rect x="${78 + i * 30}" y="${131 + (i % 2) * 2}" width="27" height="36" rx="9" fill="${(i + k) % 3 === 2 ? '#efcf94' : '#8a4422'}"/><rect x="${78 + i * 30}" y="${152 + (i % 2) * 2}" width="27" height="15" rx="7" fill="${(i + k) % 3 === 2 ? '#d1a45c' : '#5e2a13'}"/>`)}</g>`).join('') + `<g fill="none" stroke="#c9489b" stroke-width="4"><circle cx="112" cy="206" r="13"/><circle cx="130" cy="214" r="10"/><circle cx="196" cy="92" r="11"/></g>` + herbs([[88, 100], [186, 208], [170, 78]])),
  achichuk: plate([[108, 112], [160, 98], [200, 138], [184, 190], [130, 200], [92, 160], [146, 150]].map(([x, y], i) => `<g transform="translate(${x} ${y}) rotate(${i * 40})"><circle r="29" fill="#c4122f"/><circle r="24" fill="#ef4b3c"/><path d="M0-18q8 6 0 14-8-8 0-14zM0 18q8-6 0-14-8 8 0 14zM-18 0q6 8 14 0-8-8-14 0zM18 0q-6 8-14 0 8-8 14 0z" fill="#ffc06b"/></g>`).join('') + `<g fill="none" stroke="#e9b6dc" stroke-width="4">${each(5, i => `<path d="M${90 + i * 26} ${130 + (i % 2) * 44}q14-14 28 0"/>`)}</g>` + herbs([[120, 134], [170, 164], [152, 118], [112, 182]])),
  shurpa: plate(`<circle cx="150" cy="150" r="84" fill="#e29a2e"/><path d="M150 66a84 84 0 0 1 0 168 100 100 0 0 0 0-168z" fill="#c67d18"/><circle cx="120" cy="126" r="26" fill="#ffe9a8"/><circle cx="118" cy="123" r="22" fill="#fff5cf"/><path d="M160 108l44 18-8 18-44-18z" fill="#f0761b"/><path d="M160 108l44 18-3 7-44-18z" fill="#ffa437"/>${meat(176, 180, -14, 1.1)}${meat(118, 186, 20, 0.8)}<g fill="#fff3cf" opacity=".7"><circle cx="150" cy="150" r="5"/><circle cx="98" cy="160" r="4"/><circle cx="206" cy="152" r="6"/></g>${herbs([[138, 162], [150, 92], [90, 144], [188, 208]], '#3d8f4c')}`),
  non: `<circle cx="150" cy="158" r="128" fill="#1a2b5e" opacity=".18"/><circle cx="150" cy="150" r="128" fill="#b9691d"/><circle cx="147" cy="147" r="120" fill="#dd9535"/><circle cx="146" cy="146" r="112" fill="#efb257"/><circle cx="150" cy="150" r="66" fill="#d58b2c"/><circle cx="150" cy="150" r="60" fill="#e6a547"/><g fill="#a65b16">${each(16, i => `<circle cx="${(150 + 48 * Math.cos(i * 0.3927)).toFixed(1)}" cy="${(150 + 48 * Math.sin(i * 0.3927)).toFixed(1)}" r="3.500"/>`)}${each(8, i => `<circle cx="${(150 + 26 * Math.cos(i * 0.785)).toFixed(1)}" cy="${(150 + 26 * Math.sin(i * 0.785)).toFixed(1)}" r="3.500"/>`)}<circle cx="150" cy="150" r="4"/></g><g fill="#fff3cf">${each(40, i => `<ellipse cx="${(150 + (76 + (i * 13) % 34) * Math.cos(i * 1.9)).toFixed(1)}" cy="${(150 + (76 + (i * 13) % 34) * Math.sin(i * 1.9)).toFixed(1)}" rx="4" ry="2.500"/>`)}</g>`,
  chakchak: plate(`<path d="M80 176q4-84 70-94 66 10 70 94-30 34-70 34t-70-34z" fill="#c97a22"/>${(() => { const r = seeded(17); return each(70, () => { const t = r(), x = 88 + 124 * t, y = 196 - r() * 96 * Math.sin(Math.PI * t); return `<rect x="${x.toFixed(0)}" y="${y.toFixed(0)}" width="17" height="9" rx="4" transform="rotate(${(r() * 90 - 45).toFixed(0)} ${x.toFixed(0)} ${y.toFixed(0)})" fill="${r() > 0.5 ? '#f2b04a' : '#ffd27a'}"/>` }) })()}<path d="M116 104q34-24 68 2-6 30-14 12-8 34-20 6-12 26-18-2-10 12-16-18z" fill="#f7ab1e" opacity=".75"/>`),
  melon: plate([-28, 0, 28].map(r => `<g transform="rotate(${r} 150 240)"><path d="M126 96q24-20 48 0v112q-24 20-48 0z" fill="#f7ab1e"/><path d="M130 100q20-14 40 0v96q-20 12-40 0z" fill="#ffe9a8"/><path d="M138 108q12-8 24 0v72q-12 8-24 0z" fill="#fff6d8"/></g>`).join('')),
}
const dish = id => `<svg viewBox="10 10 280 280" aria-hidden="true">${DISH[id]}</svg>`
