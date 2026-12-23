// Collected hardware and valuation figures, last checked December 23, 2026.
// Totals use the low end of each estimate from resale and retail checks, not appraisals.
// Source picks: Alvin ISD (Dell Latitude 3130) and Klein ISD (Lenovo 500e Gen 3).
//
// Keep inventoryCards sums equal to inventoryTotals:
//   used:   4000 + 4500 + 1000 = 9500
//   retail: 14000 + 10000 + 3000 = 27000

export const inventoryUpdated = 'December 23, 2026'

export const inventoryTotals = {
  items: 400,
  laptops: 200,
  chargers: 200,
  districts: 2,
  usedValue: 9500,
  retailValue: 27000,
}

export const valueTotals = [
  {
    id: 'used',
    name: 'Very used / district-surplus resale',
    basis: 'Realistic cash value',
    value: 9500,
  },
  {
    id: 'retail',
    name: 'Brand new / sealed retail replacement',
    basis: 'Retail replacement value',
    value: 27000,
  },
]

// Photo inventory cards for the Numbers page. `photo: null` means the team
// still needs to shoot that photo; the page shows an honest placeholder.
export const inventoryCards = [
  {
    id: 'dell-3130',
    name: 'Dell Latitude 3130',
    district: 'Alvin ISD',
    count: 100,
    status: 'Collected',
    specs: ['Intel Pentium Silver', '4 GB RAM', '128 GB SSD'],
    used: { value: 4000, each: '$40 each' },
    retail: { value: 14000, each: '$140 each' },
    photo: '/photos/laptop-stacks.jpg',
    photoAlt: 'Stacks of Dell Latitude 3130 laptops on the floor with one open and booting',
    photoCaption: 'Stacks of Dell Latitude 3130s during a build session.',
  },
  {
    id: 'lenovo-500e',
    name: 'Lenovo 500e Gen 3 Chromebook',
    district: 'Klein ISD',
    count: 100,
    status: 'Collected',
    specs: ['ChromeOS', 'USB-C charging'],
    used: { value: 4500, each: '$45 each' },
    retail: { value: 10000, each: '$100 each' },
    photo: '/news/klein-pickup-3.jpg',
    photoAlt: 'Stacks of Lenovo 500e Gen 3 Chromebooks and chargers in the car trunk',
    photoCaption: 'Lenovo 500e Gen 3 Chromebooks from the Klein ISD pickup, December 2026.',
  },
  {
    id: 'chargers',
    name: 'USB-C chargers',
    district: 'Alvin ISD and Klein ISD',
    count: 200,
    status: 'Collected',
    specs: ['100 Dell 65W USB-C', '100 Lenovo 45W USB-C'],
    used: { value: 1000, each: '$5 each' },
    retail: { value: 3000, each: '$15 each' },
    photo: null,
    photoAlt: 'Coiled Dell 65W and Lenovo 45W USB-C chargers',
    photoCaption: 'Bench drawing: coiled Dell 65W and Lenovo 45W USB-C chargers. Photo coming soon.',
  },
]

// Bench facts from the build sessions. Only list OSes and checks the team
// has actually written about (welcome post and bench photos).
export const bench = {
  machine: 'Dell Latitude 3130',
  specs: ['Intel Pentium Silver', '4 GB single-channel RAM', '128 GB SSD'],
  checks: ['Cold boot time', 'Memory with eight open browser tabs', 'Wi-Fi', 'Trackpad', 'Audio'],
  operatingSystems: ['Lubuntu', 'Linux Mint Xfce', 'ChromeOS', 'Raspberry Pi', 'mini Windows 11'],
  note: 'About one in five machines needs a minor part swapped. The rest need software.',
}

export const basisNote =
  'Both totals are the low end of each estimate. The used figure is what the gear would realistically bring in cash. The retail figure is what it would cost to replace every item new and sealed. These are estimates, not appraisals.'

export const valueNotes = [
  {
    title: 'eBay fees and shipping eat the top end',
    body: 'Individual working 11.6-inch school laptops often list around $60–$90. Pre-owned and surplus units and parts lots sit lower. After shipping and fees, a 100-unit lot nets closer to the $40–$65 band.',
  },
  {
    title: 'Chargers have low standalone resale',
    body: 'Used OEM USB-C bricks usually move for $5–$8 each in bulk. Single eBay listings often ask about $9–$19 before fees and shipping.',
  },
  {
    title: 'Grant and in-kind value vs. cash',
    body: 'For grant or sponsor in-kind reporting, use the conservative used numbers. Overstating retail value on retired 4 GB education hardware usually gets flagged.',
  },
]

export const batches = [
  {
    district: 'Alvin ISD',
    logo: '/partners/alvin-isd.png',
    logoWidth: 256,
    logoHeight: 256,
    model: 'Dell Latitude 3130',
    detail: '100 laptops (4 GB RAM) and 100 Dell 65W USB-C chargers',
    status: 'Collected',
    date: '2026',
  },
  {
    district: 'Klein ISD',
    logo: '/partners/klein-isd.png',
    logoWidth: 240,
    logoHeight: 178,
    model: 'Lenovo 500e Gen 3 Chromebooks',
    detail: '100 Chromebooks and 100 Lenovo 45W USB-C chargers',
    status: 'Collected',
    date: 'December 2026',
  },
]

export const pilotStatus = {
  laptopUnitCost: 12,
  devicesDeployed: 'In progress',
  workshopsRun: 'In progress',
}
