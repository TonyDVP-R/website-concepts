{
const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)]
const KEY = 'lantern-saved'
const saved = { get() { try { return (JSON.parse(localStorage.getItem(KEY)) || []).filter(homeById) } catch { return [] } }, set(v) { try { localStorage.setItem(KEY, JSON.stringify(v)) } catch { /* private mode */ } } }
let mine = saved.get()
const count = () => $$('.saved-n').forEach(n => { n.textContent = mine.length })
const heart = id => `<button class="heart" data-save="${id}" aria-pressed="${mine.includes(id)}" aria-label="Save ${homeById(id).name}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21C5 15 2.500 12 2.500 8.300 2.500 5.400 4.700 3.500 7.200 3.500c2 0 3.700 1.100 4.800 3 1.100-1.900 2.800-3 4.800-3 2.500 0 4.700 1.900 4.700 4.800C21.500 12 19 15 12 21z"/></svg></button>`
const facts = h => `${h.beds} bed, ${h.baths} bath, ${h.sqft.toLocaleString('en-US')} sq ft`
const card = h => `<li class="card dusk on"><a href="home.html?id=${h.id}" tabindex="-1" aria-hidden="true"><svg viewBox="0 0 400 300">${garden(h)}</svg></a>${heart(h.id)}${h.isNew ? '<span class="tag">New this week</span>' : ''}<div><b>${usd(h.price)}</b><h3><a href="home.html?id=${h.id}">${h.name}</a></h3><p>${facts(h)}</p><p>${h.area}</p></div></li>`
document.addEventListener('click', e => {
  const b = e.target.closest('[data-save]'); if (!b) return
  const id = b.dataset.save; mine = mine.includes(id) ? mine.filter(x => x !== id) : [...mine, id]; saved.set(mine); count()
  $$(`[data-save="${id}"]`).forEach(x => x.setAttribute('aria-pressed', mine.includes(id)))
  document.dispatchEvent(new Event('saved'))
})
count()

// The hill on the first screen. A house lights up while it matches the search.
const hill = $('#hill')
if (hill) {
  const trees = [[40, 566, 0.8, 1], [232, 556, 0.7, 0], [286, 520, 0.6, 1], [452, 476, 0.7, 1], [664, 466, 0.75, 1], [690, 452, 0.55, 1], [932, 394, 0.7, 0], [1160, 352, 0.8, 1], [1190, 366, 0.6, 1], [1420, 442, 0.8, 0], [530, 628, 0.8, 0], [566, 640, 0.6, 1], [856, 616, 0.9, 1], [1130, 620, 0.8, 0], [1400, 640, 0.9, 1], [230, 634, 0.6, 1], [14, 628, 0.9, 0], [1110, 470, 0.7, 1], [420, 500, 0.5, 0], [900, 500, 0.6, 1], [940, 508, 0.8, 1], [740, 480, 0.5, 0]]
  hill.innerHTML = `<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b8fd0"/><stop offset=".62" stop-color="#c3d6f0"/><stop offset="1" stop-color="#ffd9cb"/></linearGradient><linearGradient id="lake" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6d9ccb"/><stop offset="1" stop-color="#2f659f"/></linearGradient></defs>
    <rect x="-900" y="-500" width="3300" height="1300" fill="url(#sky)"/><circle cx="1330" cy="120" r="38" fill="#fff6dc"/>${cloud(720, 170, 0.9, 0.5)}${cloud(1180, 210, 0.7, 0.45)}${cloud(980, 90, 0.5, 0.4)}
    <path d="M-900 470Q-400 330 60 420T640 380T1100 300T1700 360T2400 340V800H-900z" fill="#8fb3cf"/>
    <path d="M-900 560Q-200 520 200 500T620 440Q800 390 1040 324T1440 380T2400 400V800H-900z" fill="#4f8593"/><path d="M-900 600Q0 548 420 480T840 480T1240 442T1600 450T2400 440V800H-900z" fill="#3b7080"/><path d="M-900 640Q-100 540 160 560T620 600T1080 596T1500 600T2400 580V800H-900z" fill="#2b5a69"/>
    <path d="M1048 334Q1130 390 960 430T700 486Q560 530 760 556T1160 590Q1300 606 1250 650" fill="none" stroke="#a9c3cc" stroke-width="7" stroke-linecap="round" opacity=".55"/>
    <path d="M-900 660Q200 634 760 652T2400 640V900H-900z" fill="url(#lake)"/><g stroke="#dcebf8" stroke-width="2" stroke-linecap="round" opacity=".5"><path d="M60 700h120M330 726h180M640 690h90M860 720h210M1180 700h130M1290 742h110M120 748h90"/></g>
    <g class="dusk">${[...trees.map(([x, y, s, p]) => [y - 6, (p ? pine : oak)(x, y, s)]), ...HOMES.map(h => [h.y, `<g class="lot" data-id="${h.id}" role="link" tabindex="0" aria-label="${h.name}, ${usd(h.price)}, ${facts(h)}"><ellipse cx="${h.x + 6}" cy="${h.y + 2}" rx="${118 * h.s}" ry="${9 * h.s}" fill="#0f2f3c" opacity=".45"/><path class="glow" d="M${h.x - 46} 682h92M${h.x - 26} 698h60M${h.x - 36} 714h52M${h.x - 10} 730h34"/><g transform="translate(${h.x} ${h.y}) scale(${h.s})">${house(h.art)}</g><g class="price" transform="translate(${h.x} ${h.y - (h.art === 'villa' ? 226 : h.art === 'town' ? 210 : h.art === 'loft' ? 194 : h.art === 'aframe' ? 172 : h.art === 'modern' ? 148 : h.art === 'farm' ? 166 : 138) * h.s})"><g><rect x="-41" y="-19" width="82" height="36" rx="18"/><path d="M-8 16h16l-8 9z"/><text text-anchor="middle" y="6">${shortUsd(h.price)}</text></g></g></g>`])].sort((a, b) => a[0] - b[0]).map(x => x[1]).join('')}</g>`
  const f = $('#find'), url = new URLSearchParams(location.search)
  $('#areas').innerHTML = ['Any area', ...Object.keys(AREAS)].map((a, i) => `<label><input type="radio" name="area" value="${i ? a : ''}" ${i ? '' : 'checked'}><span>${a}</span></label>`).join('')
  for (const k of ['area', 'beds', 'max', 'sort']) if (url.has(k)) f.elements[k].value = url.get(k)
  const draw = push => {
    const area = f.elements.area.value, beds = +f.elements.beds.value, max = +f.elements.max.value, sort = f.elements.sort.value
    const list = HOMES.filter(h => (!area || h.area === area) && h.beds >= beds && h.price <= max)
    list.sort({ new: (a, b) => !!b.isNew - !!a.isNew || b.year - a.year, low: (a, b) => a.price - b.price, high: (a, b) => b.price - a.price, size: (a, b) => b.sqft - a.sqft }[sort])
    $$('.lot', hill).forEach(g => g.classList.toggle('on', list.some(h => h.id === g.dataset.id)))
    $('#max-out').textContent = max >= 1500000 ? 'Any price' : 'Up to ' + shortUsd(max)
    $('#found').textContent = list.length === 1 ? '1 home has its lights on' : list.length ? `${list.length} homes have their lights on` : 'No lights on. Try a higher price or fewer bedrooms.'
    $('#list').innerHTML = list.map(card).join(''); $('#list-h').textContent = area ? `Homes in ${area}` : 'Homes for sale'
    if (push) { const p = new URLSearchParams(); if (area) p.set('area', area); if (beds) p.set('beds', beds); if (max < 1500000) p.set('max', max); if (sort !== 'new') p.set('sort', sort); try { history.replaceState(null, '', location.pathname + (p + '' ? '?' + p : '')) } catch { /* file:// in some browsers */ } }
  }
  f.addEventListener('input', () => draw(true)); f.addEventListener('submit', e => { e.preventDefault(); $('#homes').scrollIntoView() }); draw()
  const go = e => { const g = e.target.closest('.lot'); if (g) location.href = 'home.html?id=' + g.dataset.id }
  hill.addEventListener('click', go); hill.addEventListener('keydown', e => e.key === 'Enter' && go(e))
  $('#area-list').innerHTML = Object.entries(AREAS).map(([a, t]) => { const l = HOMES.filter(h => h.area === a), avg = l.reduce((s, h) => s + h.price / h.sqft, 0) / l.length; return `<li><h3>${a}</h3><p>${t}</p><dl><div><dt>For sale</dt><dd>${l.length}</dd></div><div><dt>Average per sq ft</dt><dd>${usd(avg)}</dd></div></dl></li>` }).join('')
}

// One home
const page = $('#home')
if (page) {
  const h = homeById(new URLSearchParams(location.search).get('id')) || HOMES[0]
  document.title = `${h.name}, Lantern Homes`
  $('#d-pic').innerHTML = garden(h, 1440, 640); $('#d-name').textContent = h.name; $('#d-price').textContent = usd(h.price); $('#d-heart').innerHTML = heart(h.id)
  $('#d-facts').innerHTML = [['Bedrooms', h.beds], ['Bathrooms', h.baths], ['Floor area', h.sqft.toLocaleString('en-US') + ' sq ft'], ['Built', h.year], ['Area', h.area], ['Per sq ft', usd(h.price / h.sqft)]].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')
  $('#d-text').textContent = h.text; $('#d-has').innerHTML = h.has.map(x => `<li>${x}</li>`).join('')
  $('#time').addEventListener('change', e => { $('#d-hero').className = e.target.value })

  // Floor plan: grid cells become feet through the real floor area
  const rooms = PLANS[planOf(h)], cells = rooms.reduce((s, r) => s + r[3] * r[4], 0), ft = Math.sqrt(h.sqft / h.floors / cells)
  const W = Math.max(...rooms.map(r => r[1] + r[3])), H = Math.max(...rooms.map(r => r[2] + r[4])), U = 60, size = r => `${Math.round(r[3] * ft)} × ${Math.round(r[4] * ft)} ft`
  $('#plan').setAttribute('viewBox', `-8 -8 ${W * U + 16} ${H * U + 16}`)
  $('#plan').innerHTML = rooms.map((r, i) => `<g class="room" data-i="${i}" tabindex="0" role="button" aria-label="${r[0]}, ${size(r)}"><rect x="${r[1] * U}" y="${r[2] * U}" width="${r[3] * U}" height="${r[4] * U}"/><text x="${(r[1] + r[3] / 2) * U}" y="${(r[2] + r[4] / 2) * U + 6}" text-anchor="middle">${r[0].split(' and ')[0]}</text></g>`).join('') + `<rect class="wall" width="${W * U}" height="${H * U}"/>`
  const pick = i => { $$('.room').forEach(g => g.classList.toggle('sel', +g.dataset.i === i)); $('#room').innerHTML = `<b>${rooms[i][0]}</b>${size(rooms[i])}, about ${Math.round(rooms[i][3] * rooms[i][4] * ft * ft)} sq ft` }
  $('#plan').addEventListener('click', e => { const g = e.target.closest('.room'); if (g) pick(+g.dataset.i) }); $('#plan').addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(+e.target.closest('.room').dataset.i) } })
  $('#plan-note').textContent = h.floors > 1 ? `This is the main floor. The ${h.beds} bedrooms are on the ${h.floors === 2 ? 'floor' : 'two floors'} above.` : 'Everything is on this floor.'; pick(0)

  // Monthly cost
  const m = $('#cost').elements, cost = () => {
    const c = monthly({ price: h.price, down: +m.down.value, rate: +m.rate.value, years: +m.years.value, hoa: h.hoa }), total = c.loan + c.tax + c.insurance + c.hoa
    $('#down-o').textContent = `${m.down.value}%, ${usd(h.price * m.down.value / 100)}`; $('#rate-o').textContent = (+m.rate.value).toFixed(2) + '%'; $('#total').textContent = usd(total)
    const parts = [['Loan payment', c.loan, '#235a97'], ['Property tax', c.tax, '#7fb0e0'], ['Insurance', c.insurance, '#f2a08d'], ['HOA fee', c.hoa, '#f0c33f']].filter(p => p[1])
    $('#split').innerHTML = parts.map(p => `<i style="flex:${p[1]} 0 0;background:${p[2]}"></i>`).join(''); $('#split-l').innerHTML = parts.map(p => `<div><dt><i style="background:${p[2]}"></i>${p[0]}</dt><dd>${usd(p[1])}</dd></div>`).join('')
  }
  $('#cost').addEventListener('input', cost); cost()

  // Viewing
  const v = $('#visit'), iso = d => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`, days = []; for (const d = new Date(); days.length < 6;) { d.setDate(d.getDate() + 1); if (d.getDay()) days.push(new Date(d)) }
  $('#v-days').innerHTML = days.map((d, i) => `<label><input type="radio" name="day" value="${iso(d)}" ${i ? '' : 'checked'}><span>${d.toLocaleDateString('en-US', { weekday: 'short' })}<b>${d.getDate()}</b></span></label>`).join('')
  const RULES = { name: [x => x.trim().length > 1, 'Enter your name'], phone: [x => x.replace(/\D/g, '').length >= 7, 'Enter a phone number'] }
  const ok = n => { const el = v.elements[n], good = RULES[n][0](el.value); good ? el.removeAttribute('aria-invalid') : el.setAttribute('aria-invalid', 'true'); $(`#${n}-e`).textContent = good ? '' : RULES[n][1]; return good }
  Object.keys(RULES).forEach(n => { const el = v.elements[n]; el.addEventListener('blur', () => el.value && ok(n)); el.addEventListener('input', () => el.hasAttribute('aria-invalid') && ok(n)) })
  v.addEventListener('submit', e => {
    e.preventDefault(); const bad = Object.keys(RULES).filter(n => !ok(n)); if (bad.length) return v.elements[bad[0]].focus()
    const d = days.find(x => iso(x) === v.elements.day.value); v.hidden = true; const out = $('#v-done'); out.hidden = false
    $('p', out).textContent = `${v.elements.name.value.trim()}, we will meet you at ${h.name} on ${d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })} at ${v.elements.time.value}.`; $('h2', out).focus()
  })
  $('#more').innerHTML = HOMES.filter(x => x.id !== h.id).sort((a, b) => Math.abs(a.price - h.price) - Math.abs(b.price - h.price)).slice(0, 3).map(card).join('')
}

// Saved homes, side by side
const table = $('#compare')
if (table) {
  const draw = () => {
    const l = mine.map(homeById), none = !l.length; $('#none').hidden = !none; $('#cmp').hidden = none; if (none) return
    table.style.width = `min(100%, ${130 + l.length * 370}px)`; table.style.minWidth = `${120 + l.length * 190}px`
    const best = (f, low) => { const v = l.map(f), t = low ? Math.min(...v) : Math.max(...v); return h => l.length > 1 && f(h) === t && v.filter(x => x === t).length < l.length }
    const month = h => { const c = monthly({ price: h.price, down: 20, rate: 6.5, years: 30, hoa: h.hoa }); return c.loan + c.tax + c.insurance + c.hoa }
    const row = (name, f, show = f, low) => { const b = low === undefined ? () => false : best(f, low); return `<tr><th scope="row">${name}</th>${l.map(h => `<td${b(h) ? ' class="best"' : ''}>${show(h)}</td>`).join('')}</tr>` }
    table.innerHTML = `<thead><tr><td></td>${l.map(h => `<th class="dusk on"><a href="home.html?id=${h.id}"><svg viewBox="0 0 400 300" aria-hidden="true">${garden(h)}</svg>${h.name}</a>${heart(h.id)}</th>`).join('')}</tr></thead><tbody>${row('Price', h => h.price, h => usd(h.price), true)}${row('Per month', month, h => usd(month(h)), true)}${row('Floor area', h => h.sqft, h => h.sqft.toLocaleString('en-US') + ' sq ft', false)}${row('Per sq ft', h => h.price / h.sqft, h => usd(h.price / h.sqft), true)}${row('Bedrooms', h => h.beds, undefined, false)}${row('Bathrooms', h => h.baths, undefined, false)}${row('Built', h => h.year, undefined, false)}${row('Area', h => h.area)}${row('Has', h => h.has.join(', '))}</tbody>`
  }
  document.addEventListener('saved', draw); draw()
}

// Rough value of a home, from the homes on this site
const worth = $('#worth')
if (worth) {
  const w = worth.elements; w.area.innerHTML = Object.keys(AREAS).map(a => `<option>${a}</option>`).join('')
  const calc = () => {
    const l = HOMES.filter(h => h.area === w.area.value), avg = l.reduce((s, h) => s + h.price / h.sqft, 0) / l.length, size = Math.min(6000, Math.max(300, +w.size.value || 0)), mid = avg * size * +w.state.value, r = n => Math.round(n / 5000) * 5000
    $('#w-out').textContent = `${usd(r(mid * 0.93))} to ${usd(r(mid * 1.07))}`; $('#w-fee').textContent = usd(Math.round(mid * 0.00015) * 100); $('#w-n').textContent = l.length === 1 ? 'one home' : l.length + ' homes'; $('#w-usual').textContent = usd(Math.round(mid * 0.0003) * 100)
  }
  worth.addEventListener('input', calc); worth.addEventListener('submit', e => e.preventDefault()); calc()
  $('#s-pic').innerHTML = garden(HOMES[1], 720, 560)
}
}
