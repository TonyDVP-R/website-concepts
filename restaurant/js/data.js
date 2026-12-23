// Menu and house rules. The server keeps its own copy of the booking rules in server.py.
const MENU = [
  { id: 'plov', name: 'Osh plov', cat: 'From the pot', price: 19, tags: ['no gluten'], text: 'Red rice, lamb on the bone, two kinds of carrot, a whole head of garlic. Served until the pot is empty.' },
  { id: 'shurpa', name: 'Shurpa', cat: 'From the pot', price: 13, tags: ['no gluten'], text: 'Clear lamb broth with a whole potato, carrot and a lot of dill. Four hours on the side fire.' },
  { id: 'lagman', name: 'Lagman', cat: 'From the pot', price: 17, tags: ['hot'], text: 'Noodles pulled to order, beef, peppers and star anise in a red broth.' },
  { id: 'samsa', name: 'Lamb samsa', cat: 'From the tandoor', price: 9, tags: [], text: 'Three flaky triangles baked on the wall of the clay oven. Mind the hot juice.' },
  { id: 'pumpkin', name: 'Pumpkin samsa', cat: 'From the tandoor', price: 8, tags: ['no meat'], text: 'Roast pumpkin, onion, black cumin. Sweeter than you expect.' },
  { id: 'non', name: 'Non', cat: 'From the tandoor', price: 4, tags: ['no meat'], text: 'Round bread stamped in the middle and baked every hour. One feeds three.' },
  { id: 'manty', name: 'Manty', cat: 'Grill and steam', price: 15, tags: [], text: 'Four large steamed dumplings with hand-cut lamb, onion, sour yogurt and chili oil.' },
  { id: 'shashlik', name: 'Lamb shashlik', cat: 'Grill and steam', price: 18, tags: ['no gluten'], text: 'Two skewers over apricot wood, meat and tail fat in turns, vinegar onions.' },
  { id: 'achichuk', name: 'Achichuk', cat: 'Cold and sweet', price: 7, tags: ['no meat', 'no gluten', 'hot'], text: 'Tomato and onion sliced thin as paper, green chili, basil. Eat it with plov.' },
  { id: 'chakchak', name: 'Chak-chak', cat: 'Cold and sweet', price: 8, tags: ['no meat'], text: 'Fried dough drops in warm honey. Break it with your hands.' },
  { id: 'melon', name: 'Cold melon', cat: 'Cold and sweet', price: 6, tags: ['no meat', 'no gluten'], text: 'Whatever is ripe, cut in long slices, with a pinch of salt.' },
]
const DRINKS = [['Green tea, a pot for the table', 6], ['Black tea with quince jam', 7], ['Ayran, salted and cold', 5], ['Pomegranate juice', 7], ['Dried apricot compote', 5]]
const RULES = { seats: 48, stay: 90, maxParty: 10, daysAhead: 30, plovPerPot: 60, closedDay: 1, slots: ['12:00', '12:30', '13:00', '13:30', '14:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00'] }
const POTS = [['12:00', '14:30'], ['18:00', '22:00']]
const toMin = t => { const [h, m] = t.split(':'); return h * 60 + +m }
const h12 = t => { const [h, m] = t.split(':'); return `${h % 12 || 12}${m === '00' ? '' : ':' + m} ${h < 12 ? 'am' : 'pm'}` }
const isoDay = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
const niceDay = iso => new Date(iso + 'T12:00').toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })
const potOf = t => (toMin(t) < 960 ? 'lunch' : 'dinner')
