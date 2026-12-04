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
    'Add the verified project title before publishing this project.',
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
    '/images/projects/campuscycle/campuscycle-overview.png',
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
          src: '/images/projects/campuscycle/campuscycle-product-list.png',
          alt: 'CampusCycle product listings with search, category and sorting controls',
          caption: 'Product listings — Students can browse items and use search, category and sorting controls.',
        },
        {
          src: '/images/projects/campuscycle/campuscycle-product-detail.png',
          alt: 'CampusCycle product detail page with item information and reservation controls',
          caption: 'Product details — Item information, seller details and controls to add to the cart or request a reservation.',
        },
        {
          src: '/images/projects/campuscycle/campuscycle-reservation-requested.png',
          alt: 'Buyer reservation request details',
          caption:
            'Reservation request — A buyer reserves an item and can view the request details.',
        },
        {
          src: '/images/projects/campuscycle/campuscycle-meetup-proposal-form.png',
          alt: 'Seller meetup proposal form',
          caption:
            'Arranging a meetup — The seller suggests a date, time and place on campus.',
        },
        {
          src: '/images/projects/campuscycle/campuscycle-meetup-proposed.png',
          alt: 'Reservation after seller meetup proposal',
          caption:
            'Meetup proposed — The seller can view the meeting details sent to the buyer.',
        },
        {
          src: '/images/projects/campuscycle/campuscycle-buyer-confirmation.png',
          alt: 'Buyer confirmation of meetup',
          caption:
            'Buyer confirmation — The buyer reviews the proposed meetup and can confirm or cancel it.',
        },
        {
          src: '/images/projects/campuscycle/campuscycle-transaction-completed.png',
          alt: 'Completed CampusCycle transaction',
          caption:
            'Exchange completed — The seller confirms the handover is finished.',
        },
        {
          src: '/images/projects/campuscycle/campuscycle-reservation-statuses.png',
          alt: 'CampusCycle completed purchase and sales history with rating links',
          caption:
            'Purchase and sales history — Completed exchanges appear as records with links to rate purchases.',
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
  id: 'nourishlink', number: '02', title: 'NourishLink — AI-Assisted Food Rescue Platform',
  category: 'Full-Stack Development / AI & Automation',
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
  repository: 'https://github.com/xavlkh/ModuleGo',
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

// Case-study text below comes from the four student-supplied project write-ups,
// repository source and the ModuleGo FA presentation/journal. Reflections are
// identified as learning points; unknown AI history remains explicitly missing.
// Approved HR-friendly text checked against the group report, FA slides,
// individual learning journey and supplied source ZIP.
nourishLink.detail.overview = readyField("Project overview", [
  "NourishLink is a food rescue prototype developed to address food waste and support community food redistribution in Singapore.",
  "The platform connects restaurants, verified volunteers and partner organisations. Restaurants can submit surplus food, volunteers can arrange collections, and partner organisations can review completed deliveries.",
  "Our team explored how a shared database, AI-assisted workflows and automation could make food rescue coordination more organised and accountable.",
])
nourishLink.detail.objectives = readyField("Project objectives", [
  "Help restaurants make edible surplus food available before it goes to waste.",
  "Allow verified volunteers to discover and claim collection tasks.",
  "Provide partner organisations with clear pickup and delivery records.",
  "Demonstrate how AI and automation can support food rescue operations.",
], "list")
nourishLink.detail.roleAndContributions = readyField("My role and contributions", [
  "As the lead product and technical integrator, I focused on connecting the different parts of NourishLink into a working demonstration.",
  "Built and refined the React-based website, including its dashboards, navigation and responsive layouts.",
  "Connected the website to Supabase so restaurants, volunteers, food listings and pickups could share updated information.",
  "Developed the restaurant surplus submission form and the volunteer search, claim and delivery completion workflow.",
  "Created partner organisation views to display volunteer activity and delivery records.",
  "Built a role-based mobile app emulator within the website to demonstrate the restaurant, volunteer and partner experiences.",
  "Integrated Google Maps to help volunteers locate food collection points.",
  "Prepared n8n and Telegram workflows to demonstrate automated food submissions and volunteer coordination.",
  "Integrated a teammate's Botpress FAQ chatbot into the website.",
  "Supported deployment, documentation, presentation materials and final prototype integration.",
  "Team ownership: Denas developed the Botpress chatbot; I integrated it into the website. Denna developed the separate Flutter mobile app. My mobile contribution was the web-based role-based app emulator.",
], "list")
nourishLink.detail.technologies = readyField("Technologies used", [
  "React",
  "TypeScript",
  "Vite",
  "Supabase",
  "PostgreSQL",
  "n8n",
  "Telegram Bot",
  "Botpress integration",
  "OpenRouter",
  "Python MCP prototype",
  "Google Maps JavaScript API",
  "GitHub",
  "Vercel",
], "tags")
nourishLink.detail.developmentProcess = readyField("Development process", [
  {"title":"Planning the Food Rescue Workflow","description":"Our team developed the idea of connecting restaurants with verified volunteers and partner organisations. We identified the information needed to manage surplus food, pickups and completed deliveries."},
  {"title":"Building the Database and Website","description":"I helped develop the database structure and connected the React website to Supabase. This allowed the prototype to share information across its dashboards and workflows."},
  {"title":"Developing the Main User Workflows","description":"I implemented restaurant surplus submissions, volunteer search and collection features, and partner receipt views. These features demonstrated how food could move from restaurant availability to completed collection."},
  {"title":"Improving the User Experience","description":"I refined the website's layout, search and scrolling behaviour, mobile navigation and loading states. I also created a role-based mobile app emulator to demonstrate how different users would interact with the platform."},
  {"title":"Integrating Automation and AI","description":"I worked on n8n and Telegram workflow demonstrations for food submissions and volunteer coordination. I also integrated the team's Botpress FAQ chatbot while keeping public enquiries separate from volunteer operations."},
  {"title":"Testing and Preparing the Final Prototype","description":"I tested database loading, submission forms, volunteer workflows and responsive layouts. I then helped prepare the deployed website, supporting documentation and presentation evidence."},
], "process")
nourishLink.detail.challengesAndSolutions = readyField("Challenges and solutions", [
  {"challenge":"Connecting Different Systems","solution":"The prototype included a website, database, maps and automation tools that needed to work together. I connected the main user workflows through Supabase and organised how the different components accessed shared information."},
  {"challenge":"Preventing Confusing Data During Loading","solution":"The website briefly displayed default demonstration data before the database finished loading, which could confuse users. I improved the loading behaviour so the interface could distinguish between connected information and demonstration data."},
  {"challenge":"Improving Mobile Usability","solution":"Some navigation controls and layouts did not work well on smaller screens. I added mobile-friendly navigation and improved the scrolling and spacing of the forms, maps and app emulator."},
  {"challenge":"Choosing a Practical Mobile Prototype","solution":"Building a separate native mobile app would have increased the scope of my contribution and made integration more complicated. I developed a role-based mobile app emulator within the website, allowing the team to demonstrate the intended experience without depending on another native application."},
  {"challenge":"Separating Public AI Assistance from Volunteer Operations","solution":"Public chatbot questions and volunteer pickup activities require different levels of access. We separated the Botpress FAQ chatbot from the n8n and Telegram volunteer workflows. The automation prototype checks whether a Telegram user is registered before proceeding with volunteer operations."},
], "pairs")
nourishLink.detail.aiAssistanceAndReferences = readyField('AI assistance and references', [
  '[AI USAGE DETAILS NEEDED] Confirm the actual coding tools, prompts and reviewed suggestions used during development. The presence of an AI workflow does not establish coding-assistance history.',
  'Sources: student-supplied NourishLink project write-up and resume contribution summary; repository README and n8n-workflows/README.md at https://github.com/ZhengChengchao/C240_Team5_FA_NourishLink.',
], 'list')
nourishLink.detail.outcome = readyField('Final outcome', [
  "Our team developed a food rescue prototype that connects restaurants, volunteers and community partners through a shared platform. The prototype demonstrates how surplus food can be listed, collected and tracked, supported by automated coordination workflows.",
  "My main contribution was bringing the website, database and supporting systems together into a working demonstration. I also improved the user interface to make the different workflows easier to understand and use.",
  "This project strengthened my skills in frontend development, database integration and problem-solving, while showing me the importance of designing technology around real user needs.",
  "NourishLink remains an academic prototype, and its dashboard figures are demonstration data rather than measured food rescue results.",
])
setScreenshots(nourishLink, [
  'nourishlink-app-emulator.png',
  'nourishlink-database.png',
  'nourishlink-surplus-food.png',
  'nourishlink-map-dropoff.png',
  'nourishlink-telegram-process.png',
  'nourishlink-telegram-bot.png',
  'ingestion-webhook.png',
  'telegram-dispatcher.png',
], [
  'App emulator — a web-based prototype demonstrates restaurant, volunteer and partner roles with a demo sign-in screen.',
  'Dashboard and operations model — the interface shows demonstration figures, Supabase connection status and the data model used by the prototype.',
  'Surplus food — restaurants can submit surplus details while volunteers browse available batches and pickup options.',
  'Map handoff and receipts — the prototype displays restaurant locations alongside claimed pickups and delivery records.',
  'Automation process — the website explains how surplus submission, n8n, Telegram dispatch and receipt tracking connect.',
  'Telegram bot — the supplied conversation shows available items and an access-denied response for an unregistered account.',
  'Restaurant surplus ingestion — the repository’s original n8n webhook-to-database workflow screenshot.',
  'Telegram dispatcher — the original workflow shows identity checking, an access-denied branch and volunteer operations.',
])

moduleGo.detail.overview = readyField('Project overview', [
  'ModuleGo is a team-developed platform for Republic Polytechnic students to discover and compare modules. It includes module search, comparison, bookmarks, reviews and ratings to help students research their choices.',
  'The project also let the team practise automated testing, deployment and monitoring. My work focused on reviews and ratings, Ansible deployment setup and monitoring configuration.',
])
moduleGo.detail.objectives = readyField('Problem and objectives', [
  'Reduce the need to search across separate sources when researching modules.',
  'Let students search, compare and bookmark modules, and share reviews and ratings.',
  'Practise consistent cloud setup, automated checks and application monitoring as a team.',
], 'list')
moduleGo.detail.technologies = readyField('Technologies used', ['Python', 'Flask', 'JavaScript', 'Tailwind CSS', 'Supabase PostgreSQL', 'Docker', 'GitHub Actions', 'AWS EC2', 'Ansible', 'Prometheus', 'PostgreSQL Exporter', 'Grafana'], 'tags')
moduleGo.detail.developmentProcess = readyField('Development process', [
  { title: 'Build Reviews and Ratings', description: 'I developed review creation, reading, updates and deletion with Flask and Supabase PostgreSQL, including validation and rating summaries.' },
  { title: 'Connect Review Feedback', description: 'I added review voting to help students identify useful feedback and worked within the team’s broader module-discovery platform.' },
  { title: 'Automate Environment Setup', description: 'I created Ansible playbooks for the AWS EC2 environment. The team’s pipeline also used GitHub Actions, Docker and automated checks; these were shared team work.' },
  { title: 'Configure Monitoring', description: 'I configured Prometheus and PostgreSQL Exporter and validated Grafana locally. The original FA slides document the architecture and CI/CD approach; they do not establish production Grafana deployment.' },
], 'process')
moduleGo.detail.challengesAndSolutions = readyField('Challenges and learning', [
  { challenge: 'Keeping Review Data Useful', solution: 'Reviews needed clear validation and consistent summaries. I developed review management, rating summaries and voting. Learning reflection: database structure and permitted actions need to be considered together.' },
  { challenge: 'Moving Beyond Local Development', solution: 'Server setup and monitoring introduced work beyond writing application features. I used Ansible for repeatable setup, configured metrics collection and validated Grafana locally.' },
  { challenge: 'Planning for Hosting Costs', solution: 'The AWS deployment was shut down after cloud credits ran out to avoid ongoing charges. Learning reflection: hosting cost and infrastructure needs should be planned alongside application development. A possible Vercel migration remains a future idea.' },
], 'pairs')
moduleGo.detail.liveDemo = pendingField('Deployment status', 'Previously deployed on AWS EC2 — currently offline. Cloud credits were exhausted and continued hosting would incur charges. No working live-demo URL is provided.', 'link')
moduleGo.detail.demoVideo = readyField('Demo video', 'https://youtu.be/Ku0i29uPgmw', 'link')
nourishLink.detail.liveDemo = readyField('Live demo', 'https://c240-team5-fa-nourish-link.vercel.app/', 'link')
moduleGo.detail.outcome = readyField('Final outcome', [
  'The team developed module search, comparison, bookmarks, reviews and ratings and previously deployed the application on AWS EC2. The deployment is currently offline after cloud credits were exhausted.',
  'The original final-assessment presentation provides the homepage screenshot and architecture, CI and CD diagrams below. The historical AWS address visible in the screenshot is not a current live-demo link. The pipeline diagrams describe team work, not features developed solely by me.',
  'Grafana was validated locally. A lower-cost hosting approach, potentially Vercel with suitable architecture changes, is a future consideration only.',
])
moduleGo.detail.aiAssistanceAndReferences = readyField('AI assistance and references', [
  '[AI USAGE DETAILS NEEDED] Confirm actual AI tools, prompts, contributions and review history. No historical prompts are inferred from the journal.',
  'Sources: student-supplied ModuleGo write-up; C270 PDT Team 5.docx and C270 Team 5 FA Slides.pptx inside the local final-assessment submission archive. FA slides 4, 5, 6 and 10 provide the reproduced images; slide 12 records individual contribution areas.',
  'Repository: https://github.com/xavlkh/ModuleGo. The team’s presentation supports deployment automation and monitoring contributions; Grafana deployment claims are limited by the supplied confirmation that validation was local.',
], 'list')
setScreenshots(moduleGo, ['homepage.png', 'architecture.png', 'ci-pipeline.png', 'cd-pipeline.png'], [
  'Historical ModuleGo homepage — original image from FA slide 4. The previous AWS deployment is offline.',
  'System architecture — original team diagram from FA slide 5; Grafana was validated locally.',
  'CI pipeline — original team diagram from FA slide 6, showing automated testing and checks.',
  'CD pipeline — original team diagram from FA slide 10, showing the deployment approach with Ansible and EC2.',
])
moduleGo.detail.screenshotsAndOutcome.value.forEach((item, index) => { if (index > 0) item.background = '#ffffff' })

travelList.detail.overview = readyField('Project overview', [
  'Travel List App is an individual C304 React learning project for organising what to pack for a trip. Users can add items, track packed status and organise their list through searching, filtering and sorting.',
  'It was developed progressively during React lessons using a class starter. It is a frontend learning application; the packing list is held in memory and resets on refresh.',
])
travelList.detail.objectives = readyField('Problem and objectives', [
  'A packing checklist helps users remember items and see what is still unpacked.',
  'Support descriptions and quantities, packed/unpacked status and progress statistics.',
  'Make entries easy to find and organise while practising React forms, components and shared state.',
], 'list')
travelList.detail.roleAndContributions = readyField('My role and contributions', [
  'Developed the individual coursework application from the C304 Travel List starter using React and JavaScript.',
  'Implemented adding items and quantities, packed/unpacked actions and deletion.',
  'Added search, packed-status filters, sorting, packing statistics and controls to clear items or reset the search/filter/sort settings.',
  'Organised the interface into reusable components and improved its layout. These contributions are supported by the supplied write-up and repository source.',
], 'list')
travelList.detail.developmentProcess = readyField('Development process', [
  { title: 'Build the Form and List', description: 'Started with the item form and packing list during React lessons.' },
  { title: 'Manage Individual Items', description: 'Added packed/unpacked actions and deletion, keeping the list in shared React state.' },
  { title: 'Organise the Checklist', description: 'Added searching, filtering and sorting, alongside statistics calculated from the list.' },
  { title: 'Refine Components', description: 'Separated the form, toolbar, items and statistics into reusable components and refined the interface.' },
], 'process')
travelList.detail.challengesAndSolutions = readyField('Challenges and learning', [
  { challenge: 'Sharing Information Between Components', solution: 'The form, list and statistics needed the same item information. I kept the list in the parent component and passed data and callback functions through props. Learning reflection: choosing where state lives helps keep the interface consistent.' },
  { challenge: 'Combining Search, Filters and Sorting', solution: 'The source filters the items by search text and packed status, then sorts a copy. This lets the visible list change without rearranging the stored input order.' },
  { challenge: 'Understanding the Learning App’s Limits', solution: 'Items are stored in memory and reset on refresh. Statistics count list entries rather than total physical quantities. These are current limitations, not claims of persistence or production readiness.' },
], 'pairs')
travelList.detail.outcome = readyField('Final outcome', [
  "The completed application helps users organise their packing lists, search and filter items, and track their packing progress through a simple interface.",
  "Through this project, I strengthened my understanding of React components, user interactions and managing information across different parts of an application.",
  "The current version stores packing information during the active session rather than saving it permanently.",
])
travelList.detail.aiAssistanceAndReferences = readyField('AI assistance and references', [
  '[AI USAGE DETAILS NEEDED] Add actual tools, prompts and reviewed changes after checking your development history.',
  'Sources: supplied Travel List App write-up; repository README, src/components/App.js, PackingList.js and PackingToolbar.js at https://github.com/ZhengChengchao/Travel-List-App.',
  'Academic starting point: C304 Lessons 11–12 practical activities and https://github.com/andytaotest/travel-list-app-starter. The project extends this learning material.',
], 'list')

pokemonCards.detail.overview = readyField('Project overview', [
  'Pokémon Cards is an individual C346 learning application developed with React Native and Expo. It lets users browse a collection grouped into categories and manage entries through separate screens.',
  'I used the project to practise mobile interfaces, reusable card components, navigation and forms. It is an unofficial educational project and is not affiliated with The Pokémon Company.',
])
pokemonCards.detail.objectives = readyField('Problem and objectives', [
  'Make a small card collection easier to browse through clear categories and reusable cards.',
  'Provide dedicated screens to add, edit and delete entries with relevant confirmations.',
  'Practise React Native layouts, forms and navigation in the Android emulator.',
], 'list')
pokemonCards.detail.roleAndContributions = readyField('My role and contributions', [
  'Developed the individual React Native/Expo coursework application and reusable Pokémon cards.',
  'Displayed entries by category and connected Home, Add, Edit and Add Category screens.',
  'Implemented entry forms, editing, moving entries between categories and deletion with confirmation interactions.',
  'Refined the mobile layout and tested in an Android emulator during development, as described in the supplied write-up. This is historical development evidence, not a new test performed for this portfolio update.',
], 'list')
pokemonCards.detail.developmentProcess = readyField('Development process', [
  { title: 'Plan the Screens', description: 'Prepared low-fidelity layouts for the collection and entry-management screens.' },
  { title: 'Build the Collection View', description: 'Created grouped lists and reusable Pokémon card components.' },
  { title: 'Connect Forms and Navigation', description: 'Added separate screens for adding and editing entries, with validation and confirmation interactions.' },
  { title: 'Review in the Emulator', description: 'Used the Android emulator during development to check the interface and refine interactions.' },
], 'process')
pokemonCards.detail.challengesAndSolutions = readyField('Challenges and learning', [
  { challenge: 'Working Across Screens', solution: 'The Edit screen receives the selected entry through route parameters. It updates the original category or moves the entry to another category before returning. Learning reflection: navigation and data changes need to be considered together.' },
  { challenge: 'Confirming Changes Clearly', solution: 'The forms validate names and card numbers and use confirmation alerts for actions such as saving or deleting. This gave me practice with mobile inputs and user feedback.' },
  { challenge: 'Recognising Mobile App Limitations', solution: 'Entries and categories are stored in memory and reset after restart. Online card previews depend on a specific image URL pattern, so image availability and name matching are not guaranteed.' },
], 'pairs')
pokemonCards.detail.liveDemo = pendingField('Mobile application', 'Not available as a browser live demo — mobile application source code, portrait screenshots and the existing demo video are provided.', 'link')
pokemonCards.detail.outcome = readyField('Final outcome', [
  "I developed a mobile application that allows users to organise Pokémon cards into categories and add, edit or remove entries through a simple interface.",
  "This project helped me gain practical experience in building mobile screens, handling user input and connecting different parts of an application using React Native.",
  "The current version stores collection information during the active session, so changes are not retained after the application restarts.",
])
pokemonCards.detail.aiAssistanceAndReferences = readyField('AI assistance and references', [
  '[AI USAGE DETAILS NEEDED] Confirm actual AI tools, prompts and reviewed changes from the development history.',
  'Sources: supplied Pokémon Cards write-up; C346 Week 5–6 exercises; repository README, Navigation.js, Add.js, Edit.js and reusable card components at https://github.com/ZhengChengchao/PokemonCards.',
  'Pokémon TCG imagery is used for educational demonstration. Pokémon TCG © Nintendo, Creatures Inc., GAME FREAK inc. Official gallery: https://tcg.pokemon.com/en-us/galleries/151/.',
], 'list')

// Documentation status describes the portfolio evidence, not academic completion.
for (const project of [nourishLink, moduleGo, travelList, pokemonCards]) {
  project.caseStudyStatus = 'Project documented · AI disclosure pending'
}

// Combined C257 CA1, CA2 and FA showcase; webpage artwork is not a deployed app.
const growWithTheFlow = academicProject({
  id: 'grow-with-the-flow', number: '06',
  title: 'Grow with the Flow — SG Green Plan 2030 Campaign Design',
  category: 'UI/UX & Visual Design',
  summary: 'An individual C257 Fundamentals of Design campaign combining research, visual identity, EDM, social graphics, four webpage concepts and three chat stickers.',
  technologies: ['Adobe Illustrator', 'Adobe Photoshop'],
})
growWithTheFlow.artwork = true
growWithTheFlow.artworkGroups = [
  { title: 'Campaign Identity', layout: 'identity', files: ['campaign-mood-board.png', 'campaign-edm.png'] },
  { title: 'Campaign Graphics', layout: 'graphics', files: ['digital-banner.png', 'instagram-grid.png'] },
  { title: 'Webpage Designs', layout: 'webpages', files: ['webpage-home.png', 'webpage-about.png', 'webpage-events.png', 'webpage-contact.png'] },
  { title: 'Additional Assets', layout: 'additional', files: ['chat-sticker-collection.png'] },
]
growWithTheFlow.caseStudyStatus = 'Design project documented'
growWithTheFlow.thumbnail = readyField('Campaign preview', '/images/projects/grow-with-the-flow/digital-banner.png', 'media')
growWithTheFlow.detail.overview = readyField("Project overview", [
  "Grow with the Flow is a sustainability awareness campaign I designed around the *City in Nature* pillar of Singapore's Green Plan 2030.",
  "The campaign encourages young people to take small but meaningful actions, such as planting native species, connecting green spaces and participating in environmental activities.",
  "I developed a consistent visual identity across an electronic direct mail (EDM) design, social media graphics, four webpage designs and a set of chat stickers.",
  "Target audience: Singapore-based students and young adults, approximately 17–30 years old, who are interested in sustainability but may need simple, accessible ways to get involved.",
  "These are campaign and webpage design concepts, not a functioning or deployed website."
])
growWithTheFlow.detail.objectives = readyField("Project objectives", [
  "Encourage young people to participate in environmental activities.",
  "Communicate sustainability messages through simple, engaging visuals.",
  "Create a recognisable identity across different digital platforms.",
  "Guide audiences from awareness towards participation through clear calls to action."
], "list")
growWithTheFlow.detail.roleAndContributions = readyField("My role and contributions", [
  "I independently developed the campaign's design direction and visual materials.",
  "Developed the Grow with the Flow campaign concept around the City in Nature theme.",
  "Researched visual references and created a mood board to establish the design direction.",
  "Designed a nature-inspired colour palette and selected typography for consistent branding.",
  "Created vector illustrations, icons and campaign graphics.",
  "Designed an EDM with clear messaging, visual hierarchy and a prominent call to action.",
  "Produced a digital banner and Instagram grid for social media communication.",
  "Designed four webpages: Home, About, Events and Contact.",
  "Created three branded chat stickers to encourage everyday engagement with the campaign.",
  "Refined visual elements and layouts to maintain consistency across the different formats."
], "list")
growWithTheFlow.detail.technologies = readyField("Tools and skills", [
  "Adobe Illustrator",
  "Adobe Photoshop",
  "Visual Identity",
  "Layout Design",
  "Typography",
  "Colour Theory",
  "Vector Illustration",
  "Digital Campaign Design",
  "Visual Hierarchy",
  "Alignment",
  "Proximity",
  "Consistency",
  "Human-Centred Design"
], "tags")
growWithTheFlow.detail.developmentProcess = readyField("Development process", [
  {
    "title": "Research and Campaign Planning",
    "description": "I selected the City in Nature pillar of the SG Green Plan 2030 and developed a campaign aimed at encouraging community participation in sustainability activities."
  },
  {
    "title": "Establishing the Visual Identity",
    "description": "I created a mood board and defined a muted green, teal and cream colour palette. I selected typography and developed organic illustrations inspired by urban greenery and flowing water."
  },
  {
    "title": "Designing the EDM",
    "description": "I organised the campaign message into three main actions: Grow, Flow and Thrive. I used clear headings, illustrations and a prominent call-to-action button to guide the reader through the design."
  },
  {
    "title": "Expanding into Social Media",
    "description": "I adapted the campaign identity into a digital banner and Instagram grid, maintaining consistent colours, illustrations and messaging."
  },
  {
    "title": "Designing Webpages and Chat Stickers",
    "description": "I created four webpage designs and a set of three chat stickers. A flowing river became the main visual element connecting the webpage sections, while the stickers brought campaign messages into everyday conversations."
  },
  {
    "title": "Refining the Final Designs",
    "description": "I improved alignment, spacing and visual consistency across the materials. I also refined illustration details and adjusted layouts so that important information remained clear and readable."
  }
], "process")
growWithTheFlow.detail.challengesAndSolutions = readyField("Challenges and solutions", [
  {
    "challenge": "Maintaining Consistent Branding",
    "solution": "The campaign needed to work across different formats, including a vertical EDM, social media graphics, webpage designs and chat stickers. I established a shared colour palette, typography and illustration style so that each design remained recognisable as part of the same campaign."
  },
  {
    "challenge": "Creating a Clear Visual Journey",
    "solution": "The four webpage designs contained different types of information, which could make the experience feel disconnected. I used a flowing river illustration to connect the pages visually and guide attention through the campaign content."
  },
  {
    "challenge": "Balancing Illustrations and Readability",
    "solution": "Detailed nature illustrations sometimes competed with headings and other important information. I simplified visual elements, refined spacing and used consistent alignment to give important messages greater emphasis."
  },
  {
    "challenge": "Refining Design Assets",
    "solution": "Some early reference and AI-assisted graphics required further editing before they could fit the campaign's visual identity. I refined shapes, simplified details and adjusted colours in Adobe Illustrator to create a more consistent final result."
  }
], "pairs")
growWithTheFlow.detail.outcome = readyField('Final outcome', [
  "I created a complete visual campaign for the SG Green Plan 2030, including an electronic direct mail design, social media graphics, four webpage designs and a set of chat stickers.",
  "By applying a consistent colour palette, typography and illustration style, I brought the different materials together under one recognisable campaign identity.",
  "This project strengthened my skills in visual communication, layout design and branding. It also taught me how to balance creative ideas with clear and accessible messaging for the intended audience.",
])
growWithTheFlow.detail.aiAssistanceAndReferences = readyField("AI assistance and references", [
  "Sources: supplied C257 CA1 and FA presentations and original CA1, CA2 and FA artwork ZIPs.",
  "FA presentation documents AI-assisted exploration and sticker references, followed by manual Illustrator refinement and final design decisions."
], "list")
setScreenshots(growWithTheFlow,
  ['campaign-mood-board.png', 'campaign-edm.png', 'digital-banner.png', 'instagram-grid.png', 'webpage-home.png', 'webpage-about.png', 'webpage-events.png', 'webpage-contact.png', 'chat-sticker-collection.png'],
  ['Campaign mood board — colour palette, typography and visual references (CA1).', 'Electronic direct mail — Grow, Flow and Thrive campaign artwork (CA1).', 'Digital banner — landscape sustainability campaign design (CA2).', 'Instagram grid — nine-panel campaign composition (CA2).', 'Final Home webpage design concept (FA).', 'Final About webpage design concept (FA).', 'Final Events webpage design concept (FA).', 'Final Contact webpage design concept (FA).', 'Three chat stickers — LET’S GROW!, GO WITH THE FLOW! and I’M IN! (FA).'])

// Collaboration types supplied by the student; the resume does not label these explicitly.
// CampusCycle and NourishLink also have team evidence in their repository READMEs.
export const projectFilters = [
  { id: 'campuscycle', label: 'Full-Stack', projectType: 'team' },
  { id: 'nourishlink', label: 'AI & Automation', projectType: 'team' },
  { id: 'modulego', label: 'DevOps', projectType: 'team' },
  { id: 'travel-list-app', label: 'React', projectType: 'individual' },
  { id: 'pokemon-cards', label: 'Mobile Apps', projectType: 'individual' },
  { id: 'grow-with-the-flow', label: 'UI/UX & Visual Design', projectType: 'individual' },
]

export const projectTypeLabels = { team: 'Team Project', individual: 'Individual Project' }

export const projects = [
  { ...campusCycleProject, status: 'Academic team project', caseStudyStatus: 'Project documented', detail: { ...campusCycleProject.detail, liveDemo: readyField('Live demo', 'https://c237-software-development-ca-2-nu.vercel.app/', 'link') } },
  nourishLink, moduleGo, travelList, pokemonCards, growWithTheFlow,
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
