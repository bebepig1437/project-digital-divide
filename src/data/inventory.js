// Collected hardware and valuation figures, last checked December 23, 2026.
// Totals use the low end of each estimate from resale and retail checks, not appraisals.
// Source picks: Alvin ISD (Dell Latitude 3130) and Klein ISD (Lenovo 500e Gen 3).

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

export const inventoryItems = [
  {
    name: 'Alvin ISD Dell Latitude 3130 (4 GB RAM)',
    short: 'Dell Latitude 3130',
    district: 'Alvin ISD',
    count: 100,
    used: { value: 4000, each: '$40 each' },
    retail: { value: 14000, each: '$140 each' },
  },
  {
    name: 'Lenovo 500e Gen 3 Chromebook',
    short: 'Lenovo 500e Gen 3',
    district: 'Klein ISD',
    count: 100,
    used: { value: 4500, each: '$45 each' },
    retail: { value: 10000, each: '$100 each' },
  },
  {
    name: 'Lenovo 45W USB-C charger',
    short: 'Lenovo 45W charger',
    count: 100,
    used: { value: 500, each: '$5 each' },
    retail: { value: 1500, each: '$15 each' },
  },
  {
    name: 'Dell 65W USB-C charger',
    short: 'Dell 65W charger',
    count: 100,
    used: { value: 500, each: '$5 each' },
    retail: { value: 1500, each: '$15 each' },
  },
]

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

export const chargerCodeNote = {
  code: '24SOL9b',
  body: 'This code does not match a standard Lenovo retail part number. It is likely a batch, date, or warehouse code on a Lenovo 45W USB-C adapter. Lenovo retail part numbers for this adapter look like 4X20M26252 or GX20N20876.',
}

export const batches = [
  {
    district: 'Alvin ISD',
    logo: '/partners/alvin-isd.png',
    model: 'Dell Latitude 3130',
    detail: '100 laptops (4 GB RAM) and 100 Dell 65W USB-C chargers',
    status: 'Collected',
    date: '2026',
  },
  {
    district: 'Klein ISD',
    logo: '/partners/klein-isd.png',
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
