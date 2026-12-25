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
      'Project Digital Divide is a student-run laptop program in Pearland, Texas. We pick up retired laptops from school districts and get them ready for Houston students at no cost to families.',
    path: '/',
  },
  about: {
    title: 'About | Project Digital Divide',
    description:
      'Meet the three high schoolers behind Project Digital Divide in Pearland, Texas. We pick up retired laptops from school districts, set them up, and get them ready for Houston students at no cost to families.',
    path: '/about',
  },
  workshop: {
    title: 'Workshop | Project Digital Divide',
    description:
      'The Arduino workshop from Project Digital Divide in Pearland, Texas: eight weekly 60-minute sessions for pairs sharing one Arduino Uno kit, ending with a 90-minute Demo Day showcase.',
    path: '/workshop',
  },
  newsletter: {
    title: 'Newsletter | Project Digital Divide',
    description:
      'Newsletter from Project Digital Divide in Pearland, Texas. Updates on laptop pickups, repairs, and getting devices ready for Houston-area students.',
    path: '/newsletter',
  },
  numbers: {
    title: 'Numbers | Project Digital Divide',
    description:
      'Numbers behind Project Digital Divide in Pearland, Texas: 200 laptops from Alvin ISD and Klein ISD, plus 200 chargers, and what each model is worth. We also list the operating systems we test on the bench.',
    path: '/numbers',
  },
  getInvolved: {
    title: 'Get involved | Project Digital Divide',
    description:
      'Get involved with Project Digital Divide in Pearland, Texas. Give money through HCB, send supplies, donate laptops, or contact the team.',
    path: '/get-involved',
  },
  volunteer: {
    title: 'Volunteer | Project Digital Divide',
    description:
      'Volunteer with Project Digital Divide in Pearland, Texas. Help test laptops on the bench, mentor at workshops, talk to school districts, or work on the website.',
    path: '/volunteer',
  },
  request: {
    title: 'Request a laptop | Project Digital Divide',
    description:
      'Request a laptop for a Houston-area student from Project Digital Divide in Pearland, Texas. We have not placed any laptops yet; here is what happens after you ask.',
    path: '/request',
  },
  notFound: {
    title: 'Page not found | Project Digital Divide',
    description:
      'The page you are looking for is not here. Visit Project Digital Divide for our numbers, newsletter, and ways to help.',
    path: null,
  },
}
