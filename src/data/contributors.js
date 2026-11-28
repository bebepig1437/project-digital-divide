// Wider Circle: people, districts and sponsors that help the project but
// are not core leads. About renders contributors as cards, then a combined
// partners/sponsors band, so each array can grow on its own.
//
// Contributors render as photo cards in a responsive grid (two across on
// phones, four on desktop), so the section scales to eight or more people
// without redesigning the layout.
// Photos: files live in public/team/ and `photo` holds the public path
// (e.g. '/team/evelyn.jpg'); null falls back to a labeled placeholder.
//
// Sponsors: tier is one of 'Supporter', 'Partner' or 'Sponsor'. An empty
// array renders the open-types tile next to a "be our first sponsor" card.

export const contributors = [
  {
    name: 'Evelyn Kamal',
    role: 'Klein ISD Outreach Lead',
    contribution:
      'Helped arrange the donation from Klein ISD for our laptop refurbishing program and is helping coordinate the pickup.',
    photo: '/team/evelyn.jpg',
    link: null,
  },
  {
    name: 'Rico de Leon',
    role: 'Parent volunteer',
    contribution:
      'Manager of Point of Care at Texas Children’s Hospital with over 25 years of clinical laboratory experience. He hosts our meetings and is the parent of Joshua de Leon.',
    photo: '/team/rico.webp',
    link: null,
  },
]

export const partners = [
  {
    name: 'Alvin ISD',
    short: 'AISD',
    logo: '/partners/alvin-isd.png',
    note: 'Donated 100 Dell Latitude 3130 laptops in 2026, our first big batch.',
  },
  {
    name: 'Klein ISD',
    short: 'KISD',
    logo: '/partners/klein-isd.png',
    note: 'Offered up to 100 Lenovo 500e Chromebooks for a future batch. We’re still coordinating the details, so nothing’s confirmed yet.',
  },
]

export const sponsors = []
