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
  newsletter: {
    title: 'Newsletter | Project Digital Divide',
    description:
      'Newsletter from Project Digital Divide in Pearland, Texas. Notes from the bench on pickups, repairs, and placing devices with Houston-area students.',
    path: '/newsletter',
  },
  hardware: {
    title: 'Hardware | Project Digital Divide',
    description:
      'Hardware collected by Project Digital Divide in Pearland, Texas: 400 items from Alvin ISD and Klein ISD, with used resale and retail replacement value estimates.',
    path: '/hardware',
  },
  volunteer: {
    title: 'Volunteer | Project Digital Divide',
    description:
      'Volunteer with Project Digital Divide in Pearland, Texas. Help test and set up retired laptops, mentor at workshops, or reach out to school districts.',
    path: '/volunteer',
  },
  notFound: {
    title: 'Page not found | Project Digital Divide',
    description:
      'The page you are looking for is not here. Visit Project Digital Divide for our newsletter, collected hardware, and ways to volunteer.',
    path: null,
  },
}
