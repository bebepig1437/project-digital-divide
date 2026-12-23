// =============================================================
//  PDD site configuration: EDIT THESE before launch.
//  Everything the team needs to wire up lives here.
// =============================================================

export const site = {
  name: 'Project Digital Divide',
  shortName: 'PDD',

  email: 'projectdigitaldivide.org@gmail.com',

  socials: {
    instagram: 'https://www.instagram.com/projectdigitaldivide/',
  },
}

// Backend endpoint that emails form submissions.
// Implemented as a Vercel serverless function in /api/submit.js (uses Resend).
export const SUBMIT_ENDPOINT = '/api/submit'

export const donate = {
  // TODO(team): paste the project's HCB giving-page URL here. While it is
  // null, the "Chip in for parts" button on /donate opens an email to the team.
  hcbUrl: null,
  wishlistUrl: 'https://www.amazon.com/hz/wishlist/ls/2BSB1I7207W2K?ref_=wl_share',
}
