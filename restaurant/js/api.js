// Talks to server.py. When the pages are opened without the server (a double click or a static host),
// the same calls work on sample data kept in this browser, so the demo never breaks.
const Api = (() => {
  const KEY = 'big-kazan-demo'
  const live = location.protocol.startsWith('http') ? fetch('api/health').then(r => r.ok && r.headers.get('content-type')?.includes('json')).catch(() => false) : Promise.resolve(false)
  const fail = m => { throw new Error(m) }

  async function call(path, method = 'GET', body, token) {
    const r = await fetch('api' + path, { method, headers: { ...(body && { 'Content-Type': 'application/json' }), ...(token && { Authorization: 'Bearer ' + token }) }, body: body && JSON.stringify(body) })
    const data = await r.json().catch(() => ({}))
    return r.ok ? data : fail(typeof data.detail === 'string' ? data.detail : 'Please check the form and try again.')
  }

  // Demo version of the server rules
  const demo = {
    all() { try { return JSON.parse(localStorage.getItem(KEY)) || [] } catch { return [] } },
    save(list) { try { localStorage.setItem(KEY, JSON.stringify(list)) } catch { /* private mode */ } },
    sample(day) {
      const r = seeded(+day.replaceAll('-', '') % 99991 + 3); r()
      const names = ['Ana', 'Ben', 'Chloe', 'Dan', 'Eva', 'Farid', 'Grace', 'Hugo', 'Iris', 'Jon', 'Kira', 'Leo'], list = []
      for (let i = 0; i < 24; i++) {
        const time = r() > 0.55 ? ['18:30', '19:00', '19:30'][Math.floor(r() * 3)] : RULES.slots[Math.floor(r() * 13)], party = 2 + Math.floor(r() * 5)
        if (demo.free(list, time) >= party) list.push({ code: `S${day.slice(8)}${i + 10}`, day, time, party, plov: Math.floor(r() * 4), name: names[Math.floor(r() * 12)] + ' (sample)', phone: '555 01' + (10 + i), note: '', status: 'booked' })
      }
      return list
    },
    day(day) { const own = demo.all(), codes = own.map(b => b.code); return [...demo.sample(day).filter(b => !codes.includes(b.code)), ...own.filter(b => b.day === day)].sort((a, b) => a.time.localeCompare(b.time)) },
    free(list, t) { let peak = 0; for (let m = toMin(t); m < toMin(t) + RULES.stay; m += 30) peak = Math.max(peak, list.filter(b => b.status !== 'cancelled' && toMin(b.time) <= m && m < toMin(b.time) + RULES.stay).reduce((s, b) => s + b.party, 0)); return RULES.seats - peak },
    slots(day, party) {
      if (new Date(day + 'T12:00').getDay() === RULES.closedDay) return { closed: true, slots: [], plov: { lunch: 0, dinner: 0 } }
      const list = demo.day(day), now = new Date(), plov = { lunch: RULES.plovPerPot, dinner: RULES.plovPerPot }
      list.forEach(b => { if (b.status !== 'cancelled') plov[potOf(b.time)] -= b.plov })
      return { closed: false, plov, slots: RULES.slots.map(time => { const free = demo.free(list, time), past = day === isoDay(now) && toMin(time) < now.getHours() * 60 + now.getMinutes() + 30; return { time, free, ok: !past && free >= party } }) }
    },
    book(b) {
      const a = demo.slots(b.day, b.party); if (!a.slots.find(s => s.time === b.time)?.ok) fail('This time has just been taken. Please pick another one.')
      const code = Array.from({ length: 6 }, () => 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'[Math.floor(Math.random() * 31)]).join('')
      demo.save([...demo.all(), { ...b, code, status: 'booked' }]); return { code }
    },
    status(code, status, day) { const own = demo.all(), hit = own.find(b => b.code === code); if (hit) hit.status = status; else own.push({ ...demo.sample(day).find(b => b.code === code), status }); demo.save(own); return { ok: true } },
    cancel({ code, phone }) { const own = demo.all(), d = s => s.replace(/\D/g, ''), hit = own.find(b => b.code === code.trim().toUpperCase() && d(b.phone) === d(phone) && b.status === 'booked'); if (!hit) fail('No booking with this code and phone number.'); hit.status = 'cancelled'; demo.save(own); return { ok: true } },
  }
  return {
    live,
    slots: async (day, party) => (await live ? call(`/slots?day=${day}&party=${party}`) : demo.slots(day, party)),
    book: async b => (await live ? call('/bookings', 'POST', b) : demo.book(b)),
    cancel: async c => (await live ? call('/bookings/cancel', 'POST', c) : demo.cancel(c)),
    login: async password => (await live ? call('/staff/login', 'POST', { password }) : password === 'demo' ? { token: 'demo' } : fail('Wrong password.')),
    list: async (day, token) => (await live ? call('/staff/bookings?day=' + day, 'GET', null, token) : demo.day(day)),
    status: async (code, status, token, day) => (await live ? call('/staff/bookings/' + code, 'PATCH', { status }, token) : demo.status(code, status, day)),
  }
})()
