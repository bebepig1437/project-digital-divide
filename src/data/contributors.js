// Wider Circle: people, districts and sponsors that help the project but
// are not core leads. About renders contributors as profile blocks, then a
// combined partners/sponsors band, so each array can grow on its own.
//
// Contributors: photos live in public/team/ and `photo` holds the public path
// (e.g. '/team/evelyn.jpg'); null falls back to a labeled placeholder.
//
// Sponsors: tier is one of 'Supporter', 'Partner' or 'Sponsor'. An empty
// array renders the open-types list next to a "be our first sponsor" block.

export const contributors = [
  {
    name: 'Evelyn Kamal',
    role: 'Klein ISD Outreach Lead',
    contribution:
      'Helped arrange the donation of 100 Lenovo 500e Gen 3 Chromebooks from Klein ISD and helped coordinate the pickup.',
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
    logoWidth: 256,
    logoHeight: 256,
    status: 'Collected',
    note: 'Collected 100 Dell Latitude 3130 laptops and 100 Dell 65W USB-C chargers in 2026, our first big batch.',
  },
  {
    name: 'Klein ISD',
    short: 'KISD',
    logo: '/partners/klein-isd.png',
    logoWidth: 240,
    logoHeight: 178,
    status: 'Collected',
    note: 'Collected 100 Lenovo 500e Gen 3 Chromebooks and 100 Lenovo 45W USB-C chargers in December 2026, our second batch.',
  },
]

export const sponsors = []
