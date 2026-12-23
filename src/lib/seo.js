// Single source of truth for page titles and search descriptions.
// Pattern: "<Page> | Project Digital Divide", one plain two-sentence
// description per page that names the page and Pearland, Texas.
export const siteUrl = 'https://www.projectdigitaldivide.org'
export const siteName = 'Project Digital Divide'
export const defaultImage = `${siteUrl}/logo.webp`

export const seo = {
  home: {
    title: 'Project Digital Divide | Student-Run Laptop Program in Pearland, TX',
    description:
      'Project Digital Divide is a student-run laptop program in Pearland, Texas. We fix retired laptops and get them to Houston students at no cost to families.',
    path: '/',
  },
  about: {
    title: 'About | Project Digital Divide',
    description:
      'Meet the three high schoolers behind Project Digital Divide in Pearland, Texas. We pick up retired laptops, fix them at our bench, and place them with students.',
    path: '/about',
  },
  curriculum: {
    title: 'Curriculum | Project Digital Divide',
    description:
      'The eight-week Arduino workshop curriculum from Project Digital Divide in Pearland, Texas. Pairs of students share one Arduino Uno kit and build a blinking signal, lockout buzzer, tripwire alarm, servo vault, light theremin, and reflex game in 60-minute sessions.',
    path: '/curriculum',
  },
  newsletter: {
    title: 'Newsletter | Project Digital Divide',
    description:
      'Newsletter from Project Digital Divide in Pearland, Texas. Notes from the bench on pickups, repairs, and placing devices with Houston-area students.',
    path: '/newsletter',
  },
  numbers: {
    title: 'Numbers | Project Digital Divide',
    description:
      'Numbers behind Project Digital Divide in Pearland, Texas: 400 items from Alvin ISD and Klein ISD, and what each model is worth. We also list the operating systems we test on the bench.',
    path: '/numbers',
  },
  volunteer: {
    title: 'Volunteer | Project Digital Divide',
    description:
      'Volunteer with Project Digital Divide in Pearland, Texas. Help test and set up retired laptops, mentor at workshops, or reach out to school districts.',
    path: '/volunteer',
  },
  donate: {
    title: 'Donate | Project Digital Divide',
    description:
      'Chip in for parts, send supplies from our Amazon wishlist, or donate retired laptops to Project Digital Divide in Pearland, Texas. We fix devices up and place them with students at no cost.',
    path: '/donate',
  },
  notFound: {
    title: 'Page not found | Project Digital Divide',
    description:
      'The page you are looking for is not here. Visit Project Digital Divide for our numbers, newsletter, and ways to help.',
    path: null,
  },
}
