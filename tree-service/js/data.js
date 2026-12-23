// Prices, services and towns live here, so the owner can change them without touching the pages.
const JOBS = {
  remove: { name: 'Remove the tree', short: 'Removal', price: ft => 120 + ft * 9 + (ft ** 2) * 0.2 },
  trim: { name: 'Trim the crown', short: 'Trimming', price: ft => 110 + ft * 5.2 + (ft ** 2) * 0.05 },
  stump: { name: 'Grind the stump', short: 'Stump grinding', price: ft => 95 + ft * 3.1 },
}
const NEAR = { open: { name: 'In the open', k: 1 }, house: { name: 'By a building', k: 1.25 }, wires: { name: 'By power lines', k: 1.4 } }

function estimate({ job, ft, near, haul }) {
  const base = JOBS[job].price(ft) * (job === 'stump' ? 1 : NEAR[near].k) + (haul ? 60 + ft * 1.6 : 0)
  const round = n => Math.round(n / 10) * 10
  return [round(base * 0.88), round(base * 1.14)]
}
const HOLIDAYS = ['1-1', '7-4', '12-25'] // month-day, no visits
const usd = n => '$' + n.toLocaleString('en-US')

// Sample ZIP codes, minutes from the yard and the days a crew is there.
const TOWNS = {
  28701: ['Alder Creek', 15, 'Monday to Friday'], 28704: ['Fernhill', 20, 'Monday to Friday'], 28711: ['Black Rock', 30, 'Tuesday and Thursday'],
  28715: ['Candle Ridge', 25, 'Monday to Friday'], 28730: ['Fairbank', 25, 'Monday, Wednesday, Friday'], 28732: ['Fletcher Mill', 35, 'Tuesday and Thursday'],
  28748: ['Leaf Hollow', 40, 'Wednesday'], 28787: ['Weaver Falls', 30, 'Monday, Wednesday, Friday'],
}
