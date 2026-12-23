{
const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)]
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch { /* private mode */ } }

// Mobile menu
const menu = $('.menu')
menu?.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true'
  menu.setAttribute('aria-expanded', open); $('.top nav').classList.toggle('open', open)
})

// Estimator on the home page: the slider grows the tree in the picture
const est = $('#est')
if (est) {
  const GROUND = 700, X = 1110
  $('#house').innerHTML = `<g transform="translate(860 ${GROUND})">${houseArt}</g>`
  $('#truck').innerHTML = `<g transform="translate(560 ${GROUND + 34})">${truckArt}</g>`
  $('#ruler').innerHTML = [20, 40, 60, 80, 100].map(f => `<path d="M1352 ${GROUND - f * FT}h26" stroke="#0f3d2a" stroke-width="3"/><text x="1346" y="${GROUND - f * FT + 6}" text-anchor="end" font-size="17" font-weight="600" fill="#0f3d2a">${f} ft</text>`).join('') + `<path d="M1376 ${GROUND}V${GROUND - 100 * FT}" stroke="#0f3d2a" stroke-width="3"/>`
  const read = () => ({ job: est.job.value, kind: est.kind.value, ft: +est.ft.value, near: est.near.value, haul: est.haul.checked })
  const draw = () => {
    const s = read(), [lo, hi] = estimate(s)
    $('#wires').innerHTML = s.near === 'wires' ? `<g stroke="#26343c" fill="none" stroke-width="2.500"><path d="M620 446Q940 506 1240 446T1900 440M620 462Q940 522 1240 462T1900 456"/></g><path d="M1234 440h12v${GROUND - 440}h-12z" fill="#5b4636"/><path d="M1206 448h68v8h-68z" fill="#463528"/>` : ''
    $('#house').firstChild.setAttribute('transform', `translate(${s.near === 'house' ? 960 : 860} ${GROUND})`)
    $('#tree').innerHTML = `<g transform="translate(${X} ${GROUND + 10})"><ellipse cx="${s.ft * 0.5}" cy="4" rx="${s.ft * 2.2}" ry="9" fill="#0f3d2a" opacity=".3"/>${s.job === 'stump' ? stumpArt : treeArt(s.kind, s.ft) + (s.ft >= 25 ? climberArt(-s.ft * FT * 0.36) : '')}</g>`
    $('#ft-out').textContent = s.ft + ' ft'
    $('#ft-hint').textContent = s.ft < 25 ? 'About as tall as a one-story house' : s.ft < 45 ? 'Taller than a two-story house' : s.ft < 70 ? 'About as tall as a five-story building' : 'Needs a climber and a crane check'
    $('#price').textContent = `${usd(lo)} to ${usd(hi)}`
    $('#near-set').disabled = s.job === 'stump'
    $('#go').href = 'quote.html?' + new URLSearchParams({ ...s, haul: s.haul ? 1 : 0 })
  }
  est.addEventListener('input', draw); est.addEventListener('submit', e => e.preventDefault()); draw()
}

// Small pictures on service rows
$$('[data-art]').forEach(svg => {
  const a = { remove: `<g transform="translate(170 250)">${treeArt('conifer', 36)}</g><g transform="translate(300 262)">${stumpArt}</g>`,
    trim: `<g transform="translate(210 262)">${treeArt('broad', 40)}${climberArt(-88)}</g>`,
    stump: `<g transform="translate(200 236) scale(1.5)">${stumpArt}</g>`,
    storm: `<g transform="translate(250 260) scale(.95)">${houseArt}</g><g transform="translate(60 262) rotate(52)">${treeArt('conifer', 40)}</g>` }[svg.dataset.art]
  svg.innerHTML = `${hills(150, '#a9d3c0', '#7fbd98')}<path d="M0 244q200-22 400 0v80H0z" fill="#3f9a62"/>${a}`
})
$$('[data-from]').forEach(el => { el.textContent = 'From ' + usd(estimate({ job: el.dataset.from, ft: 10, near: 'open' })[0]) })
$$('[data-table]').forEach(el => {
  const job = el.dataset.table
  el.innerHTML = '<thead><tr><th>Tree height</th><th>In the open</th><th>By a building</th></tr></thead><tbody>' + [20, 40, 60, 80].map(ft => {
    const f = near => estimate({ job, ft, near }).map(usd).join(' to ')
    return `<tr><th scope="row">${ft} ft</th><td>${f('open')}</td><td>${f('house')}</td></tr>`
  }).join('') + '</tbody>'
})

// ZIP code check
const zip = $('#zip-form')
zip?.addEventListener('submit', e => {
  e.preventDefault()
  const code = zip.zip.value.trim(), out = $('#zip-out'), t = TOWNS[code]
  out.className = t ? 'yes' : 'no'
  out.textContent = !/^\d{5}$/.test(code) ? 'A ZIP code has 5 digits.' : t ? `Yes, we work in ${t[0]}. A crew is ${t[1]} minutes away and comes ${t[2]}.` : `${code} is outside our usual area. Call us, we take storm jobs up to 60 miles away.`
})
const towns = $('#towns')
if (towns) towns.innerHTML = Object.entries(TOWNS).sort((a, b) => a[1][1] - b[1][1]).map(([z, [n, m]]) => `<li><button type="button" data-z="${z}"><b>${n}</b><span>${m} min</span></button></li>`).join('')
towns?.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { zip.zip.value = b.dataset.z; zip.requestSubmit() } })

// Quote form in three steps
const q = $('#quote')
if (q) {
  const url = new URLSearchParams(location.search); let step = 0; const photos = []
  for (const k of ['job', 'near']) if (url.get(k) && $(`input[name=${k}][value="${CSS.escape(url.get(k))}"]`, q)) q[k].value = url.get(k)
  if (+url.get('ft') >= 10 && +url.get('ft') <= 90) q.ft.value = +url.get('ft')
  if (url.has('haul')) q.haul.checked = url.get('haul') === '1'
  const steps = $$('.step', q), iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
  const days = []; for (const d = new Date(); days.length < 10;) { d.setDate(d.getDate() + 1); if (d.getDay() % 6 && !HOLIDAYS.includes(`${d.getMonth() + 1}-${d.getDate()}`)) days.push(new Date(d)) }
  $('#days').innerHTML = days.map((d, i) => `<label><input type="radio" name="day" value="${iso(d)}" ${i ? '' : 'checked'}><span>${d.toLocaleDateString('en-US', { weekday: 'short' })}<b>${d.getDate()}</b>${d.toLocaleDateString('en-US', { month: 'short' })}</span></label>`).join('')
  const state = () => ({ job: q.job.value, ft: +q.ft.value, near: q.near.value, haul: q.haul.checked })
  const sum = () => {
    const s = state(), [lo, hi] = estimate(s), d = days.find(x => iso(x) === q.day.value)
    $('#q-ft').textContent = s.ft + ' ft'
    $('#s-art').innerHTML = `<g transform="translate(140 ${100 * FT + 20})">${s.job === 'stump' ? stumpArt : treeArt('broad', s.ft)}</g>`
    $('#s-list').innerHTML = [['Job', JOBS[s.job].short], ['Height', s.ft + ' ft'], ['Place', NEAR[s.near].name], ['Haul away', s.haul ? 'Yes' : 'No'], ['Visit', d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }) + ', ' + q.time.value]].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')
    $('#s-price').textContent = `${usd(lo)} to ${usd(hi)}`
  }
  const RULES = { name: [v => v.trim().length > 2, 'Enter your name'], phone: [v => v.replace(/\D/g, '').length >= 7, 'Enter a phone number'], address: [v => v.trim().length > 5, 'Enter the street and town'], email: [v => !v || /^\S+@\S+\.\S{2,}$/.test(v), 'Check the email address'] }
  const check = n => { const el = q[n], ok = RULES[n][0](el.value); el.toggleAttribute('aria-invalid', !ok); if (!ok) el.setAttribute('aria-invalid', 'true'); $(`#${n}-e`).textContent = ok ? '' : RULES[n][1]; return ok }
  Object.keys(RULES).forEach(n => {
    q[n].addEventListener('blur', () => check(n))
    q[n].addEventListener('input', () => q[n].hasAttribute('aria-invalid') && check(n))
  })
  const show = (n, focus = true) => {
    step = n; steps.forEach((s, i) => { s.hidden = i !== n }); $$('.prog li').forEach((l, i) => l.toggleAttribute('data-on', i <= n)); $$('.prog li')[n].setAttribute('aria-current', 'step'); $$('.prog li').forEach((l, i) => i !== n && l.removeAttribute('aria-current'))
    $('#back').hidden = n === 0; $('#next').textContent = n === 2 ? 'Send the request' : 'Next'; if (focus) $('h2', steps[n]).focus()
  }
  $('#photos').addEventListener('change', e => {
    for (const f of e.target.files) if (f.type.startsWith('image/') && photos.length < 4) photos.push(URL.createObjectURL(f))
    $('#thumbs').replaceChildren(...photos.map((src, i) => { const im = new Image(); im.src = src; im.alt = 'Photo ' + (i + 1); return im })); e.target.value = ''
  })
  $('#back').addEventListener('click', () => show(step - 1))
  q.addEventListener('input', sum)
  q.addEventListener('submit', e => {
    e.preventDefault()
    if (step < 2) return show(step + 1)
    const bad = Object.keys(RULES).filter(n => !check(n)); if (bad.length) return q[bad[0]].focus()
    const code = 'TO-' + String(Date.now()).slice(-5)
    save('tall-order-request', { code, ...state(), day: q.day.value, time: q.time.value })
    const done = $('#done'); $('#d-name').textContent = q.name.value.trim().split(' ')[0]; $('#d-code').textContent = code; $('#d-when').textContent = $('#s-list div:last-child dd').textContent
    q.hidden = true; $('.prog').hidden = true; done.hidden = false; $('h2', done).focus(); scrollTo({ top: 0, behavior: 'instant' })
  })
  sum(); show(0, false)
}
}
