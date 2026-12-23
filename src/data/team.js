// About Us team member bios.
// Rendered as portrait cards in TeamGrid; clicking a card opens the full bio
// in a glass dialog with the baby-photo toggle.
// `active: false` keeps a member's copy in the file while hiding them from
// the About roster (Sahil and Kaleb are not currently active leads).

export const team = [
  {
    name: 'Michelle Truong',
    active: true,
    focus: 'Narrative & Workshops',
    hook: 'Asked Alvin ISD for retired laptops and stayed on the thread for four months.',
    photo: '/team/michelle.jpg',
    altPhoto: '/team/babymichelle.jpg',
    altPhotoLabel: 'Baby photo',
    bio: "Michelle opened the district conversation that secured our first 100 laptops. She sent the first inquiry to Alvin ISD, stayed on it through four months of reviews until the board approved the transfer, and now writes grant narratives, runs social media, and designs the student build workshops.",
  },
  {
    name: 'Joseph Hu',
    active: true,
    focus: 'Operations & Web',
    hook: 'Keeps the batches moving, volunteers onboarded, and this website standing.',
    photo: '/team/joseph.jpg',
    altPhoto: '/team/babyjoseph.jpg',
    altPhotoLabel: 'Baby photo',
    bio: "Joseph manages project operations, milestone tracking, and our website. He handles volunteer onboarding, runs the outreach pipeline to find district technology contacts, and keeps follow-up threads moving. He also drafts grant applications and fixes things whenever the site breaks.",
  },
  {
    name: 'Joshua de Leon',
    active: true,
    focus: 'Hardware & Systems',
    hook: 'Runs the bench where every laptop gets checked, fixed, and tested.',
    photo: '/team/josh.jpg',
    altPhoto: '/team/babyjoshua.jpg',
    altPhotoLabel: 'Baby photo',
    bio: "Joshua runs the hardware bench. He handles intake, checks batteries and charging ports, swaps broken parts, and runs OS benchmarks on our Dell Latitude 3130s to see what runs fastest for daily schoolwork. He also manages spare parts storage, hardware pickups, and final quality checks before laptops go out to students.",
  },
  {
    name: 'Sahil Mohammed',
    active: false,
    focus: 'Software Tooling and Systems',
    photo: null,
    bio: "Sahil builds the internal software we run on: intake tracking, asset states, and deployment logs. While a spreadsheet works for the first batch of devices, Sahil builds the tracking tools that turn our logs into an accountable, repeatable dataset that other student teams can follow.",
  },
  {
    name: 'Kaleb Wu',
    active: false,
    focus: 'Software Tooling and Testing',
    photo: null,
    bio: "Kaleb works alongside Sahil on building and testing our internal tracking software. He focuses on hardware validation and logging tools that track each machine from district intake to student hand-off, ensuring our yield rates and bench data remain accurate and consistent.",
  },
]
