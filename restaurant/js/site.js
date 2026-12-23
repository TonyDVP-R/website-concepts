{
const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)]
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`)

$$('.ikat').forEach(el => { const w = 1200, h = +el.dataset.h || 380; el.innerHTML = `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${ikat(w, h)}</svg>` })
$$('[data-kazan]').forEach(el => { el.innerHTML = steam + kazan })

// "Next pot" line, from the visitor's clock
const pot = $('#pot')
if (pot) {
  const now = new Date(), min = now.getHours() * 60 + now.getMinutes(), open = d => d.getDay() !== RULES.closedDay
  const cur = open(now) && POTS.find(([a, b]) => toMin(a) <= min && min < toMin(b)), next = open(now) && POTS.find(([a]) => min < toMin(a))
  if (cur) pot.textContent = `The ${potOf(cur[0])} pot is open now, until ${h12(cur[1])} or the last plate.`
  else if (next) { const left = toMin(next[0]) - min; pot.textContent = `The next pot opens at ${h12(next[0])}, in ${left >= 60 ? Math.floor(left / 60) + ' h ' : ''}${left % 60} min.` }
  else { const d = new Date(now); do d.setDate(d.getDate() + 1); while (!open(d)); pot.textContent = `The next pot opens ${d - now < 864e5 + 1 ? 'tomorrow' : 'on ' + d.toLocaleDateString('en-US', { weekday: 'long' })} at noon.` }
}

// Layers of the pot
const cut = $('#cut')
if (cut) {
  cut.innerHTML = section()
  const list = $('#layers')
  list.innerHTML = LAYERS.map((l, i) => `<li><button aria-expanded="false" data-i="${i}"><b>${l.name}</b><span>${l.time}</span></button><p hidden>${l.text}</p></li>`).reverse().join('')
  const pick = (i, dim = true) => {
    $$('.layer', cut).forEach(g => g.classList.toggle('dim', dim && +g.dataset.i !== i))
    $$('button', list).forEach(b => { const on = +b.dataset.i === i; b.setAttribute('aria-expanded', on); b.parentNode.lastChild.hidden = !on })
  }
  list.addEventListener('click', e => { const b = e.target.closest('button'); if (b) pick(+b.dataset.i) })
  cut.addEventListener('click', e => { const g = e.target.closest('.layer'); if (g) pick(+g.dataset.i) })
  pick(4, false)
}

const card = m => `<li><div>${dish(m.id)}</div><h3>${m.name}<b>$${m.price}</b></h3><p>${m.text}</p>${m.tags.length ? `<small>${(s => s[0].toUpperCase() + s.slice(1))(m.tags.join(', '))}</small>` : ''}</li>`
const picks = $('#picks'); if (picks) picks.innerHTML = ['samsa', 'manty', 'lagman', 'achichuk'].map(id => card(MENU.find(m => m.id === id))).join('')

// Menu with filters
const menu = $('#menu')
if (menu) {
  const draw = () => {
    const on = $$('#diet input:checked').map(i => i.value), list = MENU.filter(m => on.every(t => (t === 'mild' ? !m.tags.includes('hot') : m.tags.includes(t))))
    menu.innerHTML = [...new Set(list.map(m => m.cat))].map(c => `<section><h2>${c}</h2><ul class="dishes">${list.filter(m => m.cat === c).map(card).join('')}</ul></section>`).join('') || '<p class="none">Nothing fits all of that. Take one filter off.</p>'
    $('#menu-n').textContent = `${list.length} of ${MENU.length} dishes`
  }
  $('#diet').addEventListener('change', draw); draw()
  $('#drinks').innerHTML = DRINKS.map(([n, p]) => `<li><span>${n}</span><b>$${p}</b></li>`).join('')
}

// Booking
const book = $('#book')
if (book) {
  const state = { party: 2, day: '', time: '', plov: 2, left: 0 }
  const days = Array.from({ length: 14 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() + i); return d })
  $('#party').innerHTML = Array.from({ length: RULES.maxParty }, (_, i) => `<label><input type="radio" name="party" value="${i + 1}" ${i === 1 ? 'checked' : ''}><span>${i + 1}</span></label>`).join('')
  $('#days').innerHTML = days.map(d => { const off = d.getDay() === RULES.closedDay; return `<label><input type="radio" name="day" value="${isoDay(d)}" ${off ? 'disabled' : ''}><span>${d.toLocaleDateString('en-US', { weekday: 'short' })}<b>${d.getDate()}</b>${off ? 'Closed' : d.toLocaleDateString('en-US', { month: 'short' })}</span></label>` }).join('')
  Api.live.then(on => { if (!on) $('#mode').textContent = 'Demo mode: bookings are kept in this browser only.' })
  const sum = () => {
    $('#s-text').innerHTML = `<b>${state.party} ${state.party === 1 ? 'guest' : 'guests'}</b><span>${state.day ? niceDay(state.day) : 'Pick a day'}</span><span>${state.time ? h12(state.time) + ', the table is yours for 90 minutes' : 'Pick a time'}</span><span>${state.plov ? state.plov + (state.plov === 1 ? ' plate' : ' plates') + ' of plov held' : 'No plov held'}</span>`
    $('#plov-n').textContent = state.plov; $('#send').disabled = !state.time
  }
  let turn = 0
  const load = async () => {
    const mine = ++turn, box = $('#times'); let a
    try { a = await Api.slots(state.day, state.party) } catch { box.innerHTML = '<p>Could not load the times. Check the connection and pick the day again.</p>'; return }
    if (mine !== turn) return
    if (!a.slots.some(s => s.time === state.time && s.ok)) state.time = ''
    state.pots = a.plov
    box.innerHTML = ['lunch', 'dinner'].map(p => `<div><h3>${p === 'lunch' ? 'Lunch' : 'Dinner'}</h3><div class="times">${a.slots.filter(s => potOf(s.time) === p).map(s => `<label><input type="radio" name="time" value="${s.time}" ${s.ok ? '' : 'disabled'} ${s.time === state.time ? 'checked' : ''}><span>${h12(s.time)}${s.ok && s.free < 13 ? `<small>${s.free} seats left</small>` : ''}</span></label>`).join('')}</div></div>`).join('') + (a.slots.some(s => s.ok) ? '' : '<p>No table for this many people on this day. Try another day or a smaller group.</p>')
    limit(); sum()
  }
  const limit = () => { const left = state.time ? state.pots[potOf(state.time)] : 20; state.plov = Math.min(state.plov, left, state.party * 2); $('#plov-note').textContent = state.time && left < 20 ? `${left} plates can still be held for this pot.` : 'Plov runs out most evenings. Held plates wait for you for 20 minutes.' }
  book.addEventListener('change', e => {
    const { name, value } = e.target
    if (name === 'party') { const same = state.plov === state.party; state.party = +value; if (same) state.plov = state.party; load() }
    if (name === 'day') { state.day = value; load() }
    if (name === 'time') { state.time = value; limit(); sum() }
  })
  $('#less').addEventListener('click', () => { state.plov = Math.max(0, state.plov - 1); sum() })
  $('#more').addEventListener('click', () => { state.plov++; limit(); sum() })
  const CHECK = { name: [v => v.trim().length > 1, 'Enter a name for the table'], phone: [v => v.replace(/\D/g, '').length >= 7, 'Enter a phone number'] }
  const valid = n => { const el = book.elements[n], ok = CHECK[n][0](el.value); ok ? el.removeAttribute('aria-invalid') : el.setAttribute('aria-invalid', 'true'); $(`#${n}-e`).textContent = ok ? '' : CHECK[n][1]; return ok }
  Object.keys(CHECK).forEach(n => { const el = book.elements[n]; el.addEventListener('blur', () => el.value && valid(n)); el.addEventListener('input', () => el.hasAttribute('aria-invalid') && valid(n)) })
  book.addEventListener('submit', async e => {
    e.preventDefault()
    const bad = Object.keys(CHECK).filter(n => !valid(n)); if (bad.length) return book.elements[bad[0]].focus()
    const btn = $('#send'), err = $('#err'); btn.disabled = true; err.textContent = ''
    try {
      const f = book.elements, { code } = await Api.book({ day: state.day, time: state.time, party: state.party, plov: state.plov, name: f.name.value, phone: f.phone.value, note: f.note.value })
      $('#t-code').textContent = code; $('#t-name').textContent = f.name.value.trim(); $('#t-when').textContent = `${niceDay(state.day)}, ${h12(state.time)}`; $('#t-who').textContent = `${state.party} ${state.party === 1 ? 'guest' : 'guests'}, ${state.plov} plov`
      $('#booking').hidden = true; $('#ticket').hidden = false; $('#ticket h1').focus(); scrollTo({ top: 0, behavior: 'instant' })
    } catch (x) { err.textContent = x.message; load() } finally { btn.disabled = !state.time }
  })
  $('#cancel').addEventListener('submit', async e => {
    e.preventDefault(); const f = e.target.elements, out = $('#c-out')
    try { await Api.cancel({ code: f.code.value, phone: f.cphone.value }); out.textContent = 'Your booking is cancelled. Come another time.'; if (state.day) load() } catch (x) { out.textContent = x.message }
  })
  const first = $('#days input:not(:disabled)'); const start = days.find(d => d.getDay() !== RULES.closedDay && (d.getDate() !== new Date().getDate() || new Date().getHours() < 20))
  ;($(`#days input[value="${isoDay(start)}"]`) || first).checked = true; state.day = isoDay(start); load()
}

// Staff page
const staff = $('#board')
if (staff) {
  let token = null, day = isoDay(new Date())
  const show = async () => {
    let list; try { list = await Api.list(day, token) } catch (x) { token = null; $('#login').hidden = false; $('#board').hidden = true; $('#l-err').textContent = x.message; return }
    const act = list.filter(b => b.status !== 'cancelled'), tot = k => act.reduce((s, b) => s + b[k], 0)
    $('#b-day').textContent = niceDay(day); $('#b-date').value = day
    $('#b-sum').innerHTML = `<div><b>${act.length}</b>tables</div><div><b>${tot('party')}</b>guests</div><div><b>${tot('plov')}</b>plates of plov held</div><div><b>${act.filter(b => b.status === 'arrived').length}</b>arrived</div>`
    $('#b-load').innerHTML = RULES.slots.map(t => { const n = act.filter(b => toMin(b.time) <= toMin(t) && toMin(t) < toMin(b.time) + RULES.stay).reduce((s, b) => s + b.party, 0); return `<li><span>${h12(t)}</span><i><u style="width:${n / RULES.seats * 100}%"></u></i><b>${n} of ${RULES.seats}</b></li>` }).join('')
    $('#b-list').innerHTML = list.map(b => `<tr class="${b.status}"><td>${h12(b.time)}</td><td><b>${esc(b.name)}</b>${b.note ? `<small>${esc(b.note)}</small>` : ''}</td><td>${b.party}</td><td>${b.plov}</td><td>${esc(b.phone)}</td><td>${b.status === 'booked' ? `<button data-c="${esc(b.code)}" data-s="arrived">Arrived</button><button data-c="${esc(b.code)}" data-s="cancelled" class="quiet">Cancel</button>` : `${b.status === 'arrived' ? 'Arrived' : 'Cancelled'} <button data-c="${esc(b.code)}" data-s="booked" class="quiet">Undo</button>`}</td></tr>`).join('') || '<tr><td colspan="6">No bookings on this day.</td></tr>'
  }
  $('#login').addEventListener('submit', async e => {
    e.preventDefault(); $('#l-err').textContent = ''
    try { token = (await Api.login(e.target.elements.password.value)).token; $('#login').hidden = true; $('#board').hidden = false; show() } catch (x) { $('#l-err').textContent = x.message }
  })
  const move = n => { const d = new Date(day + 'T12:00'); d.setDate(d.getDate() + n); day = isoDay(d); show() }
  $('#prev').addEventListener('click', () => move(-1)); $('#nextd').addEventListener('click', () => move(1))
  $('#b-date').addEventListener('change', e => { if (e.target.value) { day = e.target.value; show() } })
  $('#b-list').addEventListener('click', async e => { const b = e.target.closest('button'); if (b) { await Api.status(b.dataset.c, b.dataset.s, token, day); show() } })
}
}
