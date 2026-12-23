// Homes for sale. x, y, s place the house on the hill of the first screen.
const HOMES = [
  { id: 'overlook', art: 'modern', name: '9 Overlook Drive', area: 'Hilltop', price: 1240000, beds: 4, baths: 3, sqft: 2860, year: 2019, floors: 2, hoa: 0, isNew: true, x: 800, y: 412, s: 0.86,
    text: 'Two glass boxes set into the slope, so the living room looks over the lake and the bedrooms look into the trees. Heated floors run through the whole lower level.', has: ['Lake view', 'Two-car garage', 'Heat pump', 'Office'] },
  { id: 'beacon', art: 'villa', name: '1 Beacon Hill', area: 'Hilltop', price: 1480000, beds: 5, baths: 4, sqft: 3640, year: 1896, floors: 3, hoa: 0, x: 1046, y: 330, s: 0.88,
    text: 'The house with the tower that everyone in town uses for directions. The staircase, the stained glass and four fireplaces are original. The wiring and the roof are from 2021.', has: ['Lake view', 'Four fireplaces', 'New roof', 'Large garden'] },
  { id: 'pinecrest', art: 'aframe', name: '3 Pinecrest Road', area: 'Hilltop', price: 540000, beds: 2, baths: 2, sqft: 1120, year: 1971, floors: 2, hoa: 0, x: 560, y: 474, s: 0.8,
    text: 'A 1971 A-frame that still has its cedar walls. The front is all window and gets sun from noon until it sets behind the ridge.', has: ['Wood stove', 'Deck', 'Forest at the door'] },
  { id: 'heron', art: 'bungalow', name: '31 Heron Way', area: 'Lakeside', price: 720000, beds: 3, baths: 2, sqft: 1690, year: 1958, floors: 1, hoa: 0, isNew: true, x: 1284, y: 446, s: 0.86,
    text: 'Everything is on one level, with a covered porch along the front. The beach path starts at the end of the driveway.', has: ['No stairs', 'Covered porch', 'Beach path', 'Garage'] },
  { id: 'kettle', art: 'cottage', name: '12 Kettle Lane', area: 'Lakeside', price: 485000, beds: 2, baths: 1, sqft: 980, year: 1948, floors: 1, hoa: 0, x: 132, y: 560, s: 0.88,
    text: 'A small house with a big kitchen. The garden has two old pear trees and a shed with power, which the owner uses as a pottery studio.', has: ['Garden', 'Studio shed', 'Low running costs'] },
  { id: 'barley', art: 'farm', name: '5 Barley Mow Lane', area: 'Lakeside', price: 890000, beds: 4, baths: 3, sqft: 2380, year: 1932, floors: 2, hoa: 0, x: 372, y: 632, s: 0.92,
    text: 'A farmhouse with the barn wing opened up into one long room. There is half an acre behind it, fenced and flat.', has: ['Half an acre', 'Open kitchen', 'Barn wing', 'Room for horses'] },
  { id: 'ropewalk', art: 'town', name: '48 Ropewalk Street', area: 'Old Harbor', price: 615000, beds: 3, baths: 2, sqft: 1480, year: 1912, floors: 3, hoa: 0, x: 712, y: 612, s: 0.9,
    text: 'A narrow harbor house, one room wide and three floors tall. The top floor is a single bedroom with a window on each side.', has: ['Walk to the ferry', 'Roof window', 'Cellar'] },
  { id: 'foundry', art: 'loft', name: '22 Foundry Row, unit 4', area: 'Mill Quarter', price: 395000, beds: 1, baths: 1, sqft: 760, year: 1924, floors: 1, hoa: 280, x: 1000, y: 606, s: 0.9,
    text: 'A corner unit on the second floor of the old iron foundry. Brick on two walls, steel windows on the other two, 13 ft ceilings.', has: ['Elevator', 'Bike room', 'Shared roof deck'] },
  { id: 'fern', art: 'cabin', name: '17 Fern Hollow', area: 'Lakeside', price: 430000, beds: 2, baths: 1, sqft: 860, year: 1986, floors: 1, hoa: 0, x: 1270, y: 634, s: 0.92,
    text: 'A log cabin at the end of a gravel road, five minutes from the marina. It is winter-proof, with a new well and double glazing.', has: ['Wood stove', 'New well', 'Boat storage'] },
]
const AREAS = { Hilltop: 'Quiet roads, long views, a steep walk home.', Lakeside: 'Gardens, boats and the school.', 'Old Harbor': 'Narrow streets, the ferry, the Saturday market.', 'Mill Quarter': 'Lofts, studios and the train to the city.' }
const usd = n => '$' + Math.round(n).toLocaleString('en-US')
const shortUsd = n => (n >= 1e6 ? '$' + (n / 1e6).toFixed(2).replace(/0$/, '') + 'M' : '$' + n / 1000 + 'k')
const homeById = id => HOMES.find(h => h.id === id)

// Monthly cost: loan payment, property tax, insurance and HOA
const TAX_RATE = 0.011, INSURANCE = 0.0035
function monthly({ price, down, rate, years, hoa = 0 }) {
  const loan = price * (1 - down / 100), r = rate / 1200, n = years * 12
  return { loan: r ? loan * r / (1 - (1 + r) ** -n) : loan / n, tax: price * TAX_RATE / 12, insurance: price * INSURANCE / 12, hoa }
}

// Main floor plans on a grid. Real sizes come from the floor area, so they always add up.
const PLANS = {
  studio: [['Living room', 0, 0, 6, 5], ['Kitchen', 6, 0, 4, 3], ['Bedroom', 0, 5, 6, 4], ['Bath', 6, 6, 4, 3], ['Hall', 6, 3, 4, 3]],
  two: [['Living room', 0, 0, 6, 5], ['Kitchen', 6, 0, 5, 5], ['Bedroom', 0, 5, 5, 4], ['Hall', 5, 5, 2, 4], ['Bath', 7, 5, 4, 2], ['Bedroom 2', 7, 7, 4, 2]],
  three: [['Living room', 0, 0, 6, 5], ['Kitchen', 6, 0, 4, 5], ['Garage', 10, 0, 4, 5], ['Bedroom', 0, 5, 5, 4], ['Bath', 5, 7, 3, 2], ['Hall', 5, 5, 5, 2], ['Bath 2', 8, 7, 2, 2], ['Bedroom 2', 10, 5, 4, 2], ['Bedroom 3', 10, 7, 4, 2]],
  main: [['Living room', 0, 0, 6, 6], ['Dining room', 6, 0, 4, 3], ['Kitchen', 6, 3, 4, 3], ['Hall and stairs', 0, 6, 4, 3], ['Bath', 4, 6, 2, 3], ['Office', 6, 6, 4, 3]],
}
const planOf = h => (h.floors > 1 ? 'main' : h.beds === 1 ? 'studio' : h.beds === 2 ? 'two' : 'three')
