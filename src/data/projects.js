const pendingField = (label, guidance, type = 'text', value = null) => ({
  status: 'pending',
  label,
  guidance,
  type,
  value,
})

const readyField = (label, value, type = 'text') => ({
  status: 'ready',
  label,
  guidance: '',
  type,
  value,
})

const createDraftProject = ({ id, number, category }) => ({
  id,
  number,
  category,
  status: 'draft',

  title: pendingField(
    'Project title',
    'Add the verified project title before publishing this case study.',
  ),

  summary: pendingField(
    'Project summary',
    'Add a short verified summary of the project.',
  ),

  thumbnail: pendingField(
    'Project thumbnail',
    'Add a real project screenshot.',
    'media',
  ),

  detail: {
    overview: pendingField(
      'Project overview',
      'Describe the project and its purpose.',
    ),

    objectives: pendingField(
      'Objectives',
      'Add the project objectives.',
      'list',
    ),

    roleAndContributions: pendingField(
      'My role and contributions',
      'Describe your verified contributions.',
      'list',
    ),

    technologies: pendingField(
      'Technologies used',
      'List the technologies actually used.',
      'tags',
    ),

    developmentProcess: pendingField(
      'Development process',
      'Describe the development stages.',
      'process',
      [
        { title: null, description: null },
        { title: null, description: null },
        { title: null, description: null },
        { title: null, description: null },
      ],
    ),

    challengesAndSolutions: pendingField(
      'Challenges and solutions',
      'Describe challenges and how they were solved.',
      'pairs',
    ),

    screenshotsAndOutcome: pendingField(
      'Screenshots and final outcome',
      'Add real screenshots and captions.',
      'gallery',
      [
        { src: null, alt: null, caption: null },
        { src: null, alt: null, caption: null },
        { src: null, alt: null, caption: null },
      ],
    ),

    demoVideo: pendingField(
      'Demo video',
      'Add a working demonstration video link.',
      'link',
    ),

    repository: pendingField(
      'GitHub repository',
      'Add the correct repository URL.',
      'link',
    ),

    aiAssistanceAndReferences: pendingField(
      'AI assistance and references',
      'Add AI usage and project references.',
      'list',
    ),
  },
})


// ============================================================
// PROJECT 01: CAMPUSCYCLE
// C237 Software Application Development
// Academic Team Project
// ============================================================

const campusCycleProject = {
  id: 'campuscycle',
  number: '01',
  category: 'Development',
  status: 'draft',

  title: readyField(
    'Project title',
    'CampusCycle',
  ),

  summary: readyField(
    'Project summary',
    'A student marketplace that makes it easier to give pre-owned items a second life.',
  ),

  thumbnail: readyField(
    'Project thumbnail',
    '/images/projects/campuscycle/campuscycle-overview.webp',
    'media',
  ),

  detail: {

    // 01. PROJECT OVERVIEW

    overview: readyField(
      'Project overview',
      'CampusCycle is a second-hand marketplace my team developed for Republic Polytechnic students. Students can browse, sell and reserve pre-owned items such as textbooks and study equipment. Our aim was to make useful items more affordable while encouraging students to reuse what they already have.',
    ),

    objectives: readyField(
      'Objectives',
      [
        'Make it easier for students to find and sell useful pre-owned items.',
        'Help buyers and sellers arrange meetups and complete exchanges smoothly.',
        'Keep item availability and past transactions clear and accurate.',
      ],
      'list',
    ),

    // 02. MY ROLE AND TECHNOLOGIES

    roleAndContributions: readyField(
      'My role and contributions',
      [
        'Built the reservation feature so buyers could reserve items from a product page or their shopping cart.',
        'Enabled sellers to suggest meetup arrangements, buyers to confirm them and sellers to mark exchanges as complete.',
        'Added cancellation and rejection options that correctly return reserved items to the available stock.',
        'Created reservation details and transaction histories so users could keep track of their purchases and sales.',
        'Worked with a teammate to connect completed transactions with the rating feature.',
        'Helped make the navigation, filters and footer more consistent across the website.',
      ],
      'list',
    ),

    technologies: readyField(
      'Technologies used',
      [
        'JavaScript',
        'Node.js',
        'Express.js',
        'EJS',
        'MySQL',
        'Bootstrap',
        'HTML',
        'CSS',
        'Git / GitHub',
      ],
      'tags',
    ),

    // 03. DEVELOPMENT PROCESS

    developmentProcess: readyField(
      'Development process',
      [
        {
          title: 'Plan the Buying and Selling Journey',
          description:
            'Planned what buyers and sellers needed to do at each stage, from reserving an item to arranging a meetup and completing or cancelling the exchange.',
        },
        {
          title: 'Build the Reservation Feature',
          description:
            'Built the option to reserve items from product pages and the shopping cart. Added checks to make sure the item was available and the request was valid.',
        },
        {
          title: 'Support Meetups and Updates',
          description:
            'Added the steps for sellers to suggest a meetup, buyers to confirm it and sellers to complete the exchange. Also handled cancellations and rejected requests.',
        },
        {
          title: 'Connect Features and Improve Consistency',
          description:
            'Connected completed exchanges to purchase and sales history and a teammate’s rating feature. Helped ensure the website looked and worked consistently across different pages.',
        },
      ],
      'process',
    ),

    // 04. CHALLENGES AND SOLUTIONS

    challengesAndSolutions: readyField(
      'Challenges and solutions',
      [
        {
          challenge:
            'Keeping Item Availability Accurate',
          solution:
            'An item could be requested by more than one buyer. I added availability checks so reservations would only go through when enough stock remained.',
        },
        {
          challenge:
            'Handling Cancellations Correctly',
          solution:
            'When a reservation was cancelled or rejected, the reserved quantity needed to become available again. I added safeguards to prevent the same quantity from being returned more than once.',
        },
        {
          challenge:
            'Making Sure Users Could Only Manage Their Own Reservations',
          solution:
            'Buyers and sellers have different responsibilities. I added checks to ensure each person could only take actions they were allowed to perform on a reservation.',
        },
      ],
      'pairs',
    ),

    // 05. SCREENSHOTS AND FINAL OUTCOME

    screenshotsAndOutcome: readyField(
      'Screenshots and final outcome',
      [
        {
          src: '/images/projects/campuscycle/campuscycle-reservation-requested.webp',
          alt: 'Buyer reservation request details',
          caption:
            'Reservation request — A buyer reserves an item and can view the request details.',
        },
        {
          src: '/images/projects/campuscycle/campuscycle-meetup-proposal-form.webp',
          alt: 'Seller meetup proposal form',
          caption:
            'Arranging a meetup — The seller suggests a date, time and place on campus.',
        },
        {
          src: '/images/projects/campuscycle/campuscycle-meetup-proposed.webp',
          alt: 'Reservation after seller meetup proposal',
          caption:
            'Meetup proposed — The buyer can review the suggested arrangements.',
        },
        {
          src: '/images/projects/campuscycle/campuscycle-buyer-confirmation.webp',
          alt: 'Buyer confirmation of meetup',
          caption:
            'Buyer confirmation — The buyer accepts the proposed meetup.',
        },
        {
          src: '/images/projects/campuscycle/campuscycle-transaction-completed.webp',
          alt: 'Completed CampusCycle transaction',
          caption:
            'Exchange completed — The seller confirms the handover is finished.',
        },
        {
          src: '/images/projects/campuscycle/campuscycle-reservation-statuses.webp',
          alt: 'CampusCycle reservation status list',
          caption:
            'Reservation history — Users can track requests at different stages.',
        },
      ],
      'gallery',
    ),


    // 06. PROJECT LINKS

    demoVideo: readyField(
      'Demo video',
      '/videos/campuscycle/campuscycle-demo.mp4',
      'link',
    ),

    repository: readyField(
      'GitHub repository',
      'https://github.com/ZhengChengchao/C237_SoftwareDevelopment_CA2',
      'link',
    ),

    // 07. AI ASSISTANCE AND REFERENCES

    aiAssistanceAndReferences: readyField(
      'AI assistance and references',
      [
        'AI coding tools were used to help draft and review parts of the reservation feature. I adapted the suggestions to fit our project and added checks for item availability and user permissions.',
        'Supporting evidence: C237 CA2 Team Development Journal and CampusCycle team presentation.',
        'This was a team project. My main responsibility was the reservation feature, while teammates worked on other features such as product listings, user accounts, the shopping cart, reports and ratings.',
      ],
      'list',
    ),
  },
}


// ============================================================
// EXPORT PROJECTS
// ============================================================

export const projects = [
  campusCycleProject,

  createDraftProject({
    id: 'design-ux',
    number: '02',
    category: 'Design & UX',
  }),

  createDraftProject({
    id: 'ai-data-automation',
    number: '03',
    category: 'AI, Data & Automation',
  }),
]


// Portfolio category navigation
export const projectCategories = projects.map(
  ({ id, number, category }) => ({
    id,
    number,
    label: category,
  }),
)


// Check whether a field is ready to display
export const isFieldReady = (field) =>
  field.status === 'ready' && field.value !== null
