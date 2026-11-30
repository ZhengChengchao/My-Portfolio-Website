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
  category: 'Full-Stack Web Development',
  status: 'draft',

  title: readyField(
    'Project title',
    'CampusCycle — Second-hand Marketplace Web Application',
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
      'https://youtu.be/A2x_j6i34as',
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

// Keep unknown case-study evidence explicit, without implying the academic work is unfinished.
function academicProject({ id, number, title, category, summary, technologies, contributions, repository, mobile = false }) {
  const project = createDraftProject({ id, number, category })
  project.status = 'Academic project'
  project.caseStudyStatus = 'Documentation in preparation'
  project.mobile = mobile
  project.title = readyField('Project title', title)
  project.summary = readyField('Project summary', summary)
  project.thumbnail = pendingField('[SCREENSHOT NEEDED]', 'Add a verified project preview.', 'media')
  project.detail.overview = readyField('Project overview', summary)
  project.detail.roleAndContributions = contributions
    ? readyField('My role and contributions', contributions, 'list')
    : pendingField('[PERSONAL CONTRIBUTION NEEDS VERIFICATION]', 'Confirm which parts of this learning project you implemented.', 'list')
  project.detail.technologies = readyField('Technologies used', technologies, 'tags')
  project.detail.screenshotsAndOutcome = pendingField('[SCREENSHOT NEEDED]', 'Screenshots and verified outcome evidence are being prepared.', 'gallery', [{ src: null, alt: null, caption: '[SCREENSHOT NEEDED]' }])
  project.detail.developmentProcess = pendingField('[PROJECT DETAILS NEEDED]', 'Add verified development stages and personal reflections.', 'process', [])
  project.detail.challengesAndSolutions = pendingField('[PROJECT DETAILS NEEDED]', 'Add actual challenges and solutions.', 'pairs')
  project.detail.demoVideo = pendingField('[VIDEO NEEDED]', 'Add a demonstration video.', 'link')
  project.detail.repository = repository ? readyField('GitHub repository', repository, 'link') : pendingField('[LINK NEEDED]', 'GitHub repository URL needed.', 'link')
  project.detail.liveDemo = pendingField('Live demo [LINK NEEDED]', 'Add a verified live demo if available.', 'link')
  project.detail.aiAssistanceAndReferences = pendingField('[PROJECT DETAILS NEEDED]', 'Confirm AI assistance and references for this project.', 'list')
  return project
}

const nourishLink = academicProject({
  id: 'nourishlink', number: '02', title: 'NourishLink — AI-Powered Food Rescue Logistics Platform',
  category: 'Web Development / AI & Automation',
  summary: 'A food-rescue prototype connecting restaurant surplus, volunteer pickups and partner receipt tracking.',
  technologies: ['React', 'TypeScript', 'Supabase', 'n8n', 'Telegram'],
  repository: 'https://github.com/ZhengChengchao/C240_Team5_FA_NourishLink',
  contributions: ['Served as team captain and technical integrator.', 'Integrated the React/TypeScript frontend with Supabase.', 'Connected n8n/Telegram automation workflows to support surplus data and volunteer operations. This was a team prototype, not an independently developed application.'],
})

const moduleGo = academicProject({
  id: 'modulego', number: '03', title: 'ModuleGo — Module Discovery & Comparison Platform',
  category: 'DevOps / Web Development',
  summary: 'A module discovery and comparison platform with review and rating functionality.',
  technologies: ['Python', 'Flask', 'Supabase PostgreSQL', 'AWS EC2', 'Ansible', 'Prometheus', 'Grafana'],
  repository: 'https://github.com/ZhengChengchao/ModuleGo',
  contributions: ['Developed review and rating features using Flask and Supabase PostgreSQL.', 'Implemented CRUD operations, validation, rating summaries and review voting.', 'Created Ansible playbooks for AWS EC2 setup.', 'Configured basic Prometheus/PostgreSQL Exporter monitoring.', 'Validated Grafana locally; production Grafana deployment is not claimed.'],
})

const travelList = academicProject({
  id: 'travel-list-app', number: '04', title: 'Travel List App', category: 'Cloud Application Development',
  summary: 'A C304 React learning project for organising packing items, tracking packed status and viewing packing progress. Users can add, delete, search, filter, sort and clear list entries.',
  technologies: ['React', 'JavaScript', 'HTML', 'CSS'],
  repository: 'https://github.com/ZhengChengchao/Travel-List-App',
})
travelList.detail.objectives = readyField('Objectives', ['Practise React components, props, events and shared state through an interactive packing list.'], 'list')
travelList.detail.liveDemo = readyField('Live demo', 'https://my-travel-list-lime.vercel.app/', 'link')
travelList.detail.aiAssistanceAndReferences = readyField('References and AI disclosure', ['Repository README: C304 Lessons 11–12 practical activities, extended from https://github.com/andytaotest/travel-list-app-starter.', '[PROJECT DETAILS NEEDED] Confirm personal changes and AI assistance. List data is held in memory and resets on refresh; no backend or database is claimed.'], 'list')

const pokemonCards = academicProject({
  id: 'pokemon-cards', number: '05', title: 'Pokémon Cards', category: 'Mobile App Development', mobile: true,
  summary: 'A C346 React Native and Expo learning app for browsing Pokémon cards in categories, adding and editing entries, deleting cards with confirmation and navigating between screens.',
  technologies: ['React Native', 'Expo', 'JavaScript'],
  repository: 'https://github.com/ZhengChengchao/PokemonCards',
})
pokemonCards.detail.demoVideo = readyField('Demo video', 'https://youtu.be/XXWWWiEc8HM', 'link')
pokemonCards.detail.objectives = readyField('Objectives', ['Practise mobile layouts, forms, grouped lists and navigation through a card collection app.'], 'list')
pokemonCards.detail.aiAssistanceAndReferences = readyField('References and AI disclosure', ['C346 Week 5–6 exercises; repository README and Add.js, Edit.js and Navigation.js.', 'Pokémon TCG imagery is used for educational demonstration. Pokémon TCG © Nintendo, Creatures Inc., GAME FREAK inc. This is an unofficial student project.', '[PROJECT DETAILS NEEDED] Confirm personal changes and AI assistance. Entries are stored in memory and reset after restart.'], 'list')

// Screenshots copied from each repository's documented screenshots folder.
function setScreenshots(project, files, captions) {
  project.thumbnail = readyField('Project thumbnail', `/images/projects/${project.id}/${files[0]}`, 'media')
  project.detail.screenshotsAndOutcome = readyField('Screenshots and final outcome', files.map((file, index) => ({
    src: `/images/projects/${project.id}/${file}`, alt: captions[index], caption: captions[index],
  })), 'gallery')
}
setScreenshots(travelList,
  ['01-home.png', '02-packing-list.png', '03-search-filter.png', '04-completed.png', '05-mobile.png'],
  ['Empty packing list', 'Packing-list entries', 'Search and filter controls', 'Completed packing list', 'Mobile layout'])
setScreenshots(pokemonCards,
  ['home1.png', 'home2.png', 'add-pokemon.png', 'edit-pokemon.png', 'add-category.png', 'delete-confirmation.png'],
  ['Collection home screen', 'Grouped Pokémon cards', 'Add Pokémon screen', 'Edit Pokémon screen', 'Add category screen', 'Delete confirmation'])

// Collaboration types supplied by the student; the resume does not label these explicitly.
// CampusCycle and NourishLink also have team evidence in their repository READMEs.
export const projectFilters = [
  { id: 'campuscycle', label: 'Full-Stack', projectType: 'team' },
  { id: 'nourishlink', label: 'AI & Automation', projectType: 'team' },
  { id: 'modulego', label: 'DevOps', projectType: 'team' },
  { id: 'travel-list-app', label: 'React', projectType: 'individual' },
  { id: 'pokemon-cards', label: 'Mobile Apps', projectType: 'individual' },
]

export const projectTypeLabels = { team: 'Team Project', individual: 'Individual Project' }

export const projects = [
  { ...campusCycleProject, status: 'Academic team project', caseStudyStatus: 'Case study available', detail: { ...campusCycleProject.detail, liveDemo: pendingField('Live demo [LINK NEEDED]', 'Add a verified live application URL if available.', 'link') } },
  nourishLink, moduleGo, travelList, pokemonCards,
].map((project) => {
  const classification = projectFilters.find((item) => item.id === project.id)
  return { ...project, projectType: classification.projectType, filterLabel: classification.label }
})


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
