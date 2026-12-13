// ─────────────────────────────────────────────────────────────
// All site content lives here. Edit this file to update the site.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Bala Meghana Duggimpudi',
  shortName: 'Bala Meghana',
  role: 'Software Engineer',
  location: 'Houston, TX',
  tagline: 'I build software that makes things run.',
  subTagline:
    'Factory floors, financial platforms, and AI tools that make work simpler. Full-stack engineer working across manufacturing systems, fintech, and practical AI.',
  email: 'balameghanaduggimpudi@gmail.com',
  linkedin: 'https://www.linkedin.com/in/bala-meghana-duggimpudi-265ba6183/',
  github: 'https://github.com/BalaMeghanaDuggimpudi',
  // Résumé buttons (nav + hero) link to this file in /public.
  // Put your PDF in public/ with this name, or set to '' to hide both buttons.
  resume: '',
  photo: 'profile.jpg',
  // Professional experience, used for the live "uptime" counter
  experienceSpans: [
    { from: '2021-08', to: '2023-07' }, // HSBC
    { from: '2025-07', to: null }, // Foxconn (present)
  ],
}

export const about = {
  paragraphs: [
    "I enjoy the whole journey of building software: designing APIs (application programming interfaces), building user interfaces, modeling databases, automating workflows, and getting reliable software into production, then keeping it there.",
    'Today I build Manufacturing Execution Systems (MES) and Warehouse Management Systems (WMS) for electronics and AI-server production at Foxconn: material tracking, inventory, production workflows, and end-to-end traceability. Working closely with teams on the factory floor has taught me that good engineering starts with understanding real problems, not just writing code.',
    'I started my career at HSBC, right out of college, on the user interface (UI) team for commercial-banking payment applications. I built React pages for payment types like Zelle, ACH (Automated Clearing House) transfers, and real-time payments across the US, Canada, the UK, Hong Kong, and Japan. Working in Agile sprints alongside the Java, API, and mainframe teams taught me how much care goes into software that moves money: accuracy, security, and getting every detail right.',
    "Lately I've been exploring how AI can make enterprise systems more useful: Large Language Models (LLMs), Model Context Protocol (MCP), and AI agents that securely connect to enterprise APIs and structured data so teams can find answers and automate repetitive work.",
  ],
  quote:
    'Good engineering, to me, is about making complex things work simply — and making them work reliably.',
  pillars: [
    {
      icon: '⚙',
      title: 'The factory floor',
      text: 'Manufacturing Execution Systems (MES) and Warehouse Management Systems (WMS) for AI-server manufacturing: receiving, inventory, serial traceability, palletization, shipping, and labeling.',
    },
    {
      icon: '◈',
      title: 'Financial platforms',
      text: 'React interfaces for commercial-banking payment applications at HSBC: Zelle, ACH, and real-time payments across five countries.',
    },
    {
      icon: '✦',
      title: 'Practical AI',
      text: 'Connecting Large Language Models (LLMs) and AI agents to enterprise data with Model Context Protocol (MCP), FastAPI, and Copilot Studio, grounded in solid backend engineering.',
    },
  ],
  languages: [
    { name: 'English', level: 'Full professional' },
    { name: 'Telugu', level: 'Native' },
    { name: 'Hindi', level: 'Working' },
  ],
}

// "How I ship": the delivery pipeline
export const pipeline = [
  {
    id: 'understand',
    label: 'Understand',
    cmd: 'gather --requirements',
    headline: 'Start with the people, not the ticket.',
    text: 'I work on-site with manufacturing engineers, warehouse operations, quality, SAP (enterprise resource planning), and IT partners to understand what is actually happening on the floor. At HSBC, I was on the UI team and worked in Agile sprints with the Java, API, and mainframe teams to deliver features end to end.',
    tags: ['Requirements analysis', 'Stakeholder collaboration', 'Defect triage'],
  },
  {
    id: 'design',
    label: 'Design',
    cmd: 'design --impact=downstream',
    headline: 'Think about who else touches the data.',
    text: 'Before writing code I map data models, API (application programming interface) contracts, and downstream impact across manufacturing execution (MES), warehouse management (WMS), SAP enterprise resource planning (ERP), and internal systems, so a change in one place does not quietly break another.',
    tags: ['System design', 'Data modeling', 'REST API design'],
  },
  {
    id: 'build',
    label: 'Build',
    cmd: 'build --full-stack',
    headline: 'Full-stack, end to end.',
    text: 'Python, Django, and FastAPI services; React and JavaScript frontends; PostgreSQL with PL/pgSQL (PostgreSQL’s built-in programming language) for business rules that need to live close to the data. React payment pages at HSBC.',
    tags: ['Python', 'Django', 'FastAPI', 'React', 'PostgreSQL'],
  },
  {
    id: 'test',
    label: 'Test',
    cmd: 'test --functional --regression --integration',
    headline: 'Prove it before it ships.',
    text: 'Functional, regression, and integration testing plus peer code reviews. Integrations get extra attention because that is where data quietly goes wrong.',
    tags: ['Integration testing', 'Regression testing', 'Code reviews'],
  },
  {
    id: 'release',
    label: 'Release',
    cmd: 'deploy --docker --ci',
    headline: 'Repeatable, coordinated releases.',
    text: 'Docker deployments through Jenkins and GitLab CI/CD (continuous integration and continuous delivery: automated build, test, and release pipelines) at Foxconn.',
    tags: ['Docker', 'GitLab CI/CD', 'Jenkins'],
  },
  {
    id: 'verify',
    label: 'Verify & support',
    cmd: 'verify --env=production',
    headline: 'Done means working on the floor.',
    text: 'I verify changes in live production workflows and own production support. When something breaks I trace it through logs, SQL (database query) analysis, and root-cause investigation, then ship a fix that stays fixed.',
    tags: ['Production support', 'Root-cause analysis', 'Deployment verification'],
  },
]

export const experience = [
  {
    id: 'foxconn',
    kind: 'work',
    role: 'Software Engineer',
    org: 'Foxconn Industrial Internet USA',
    place: 'Houston, TX',
    period: 'Jul 2025 – Present',
    summary:
      'Own enhancements, maintenance, and production support for Manufacturing Execution Systems (MES) and Warehouse Management Systems (WMS) in electronics and AI-server manufacturing.',
    points: [
      'Build full-stack workflows with Python, Django, FastAPI, React, and PostgreSQL for material receiving, inventory, serial-number traceability, palletization, shipping, and labeling.',
      'Design and maintain REST APIs (standard web interfaces between systems) and integrations across MES, WMS, SAP enterprise resource planning (ERP), and internal systems; improve validation, traceability, and reliability.',
      'Optimize PL/pgSQL (PostgreSQL’s built-in programming language) procedures, functions, and SQL queries; debug application, API, and database issues through logs and root-cause analysis.',
      'Collaborate on-site with manufacturing engineering, warehouse, quality, SAP, and IT teams to prioritize defects and resolve production-impacting issues.',
      'Explore AI-powered enterprise solutions using Large Language Models (LLMs), Model Context Protocol (MCP), FastAPI, and Microsoft Copilot Studio.',
    ],
    stack: ['Python', 'Django', 'FastAPI', 'React', 'PostgreSQL', 'Docker', 'GitLab CI/CD', 'SAP'],
  },
  {
    id: 'uh',
    kind: 'edu',
    role: 'M.S. Computer Science',
    org: 'University of Houston',
    place: 'Houston, TX',
    period: 'Aug 2023 – May 2025',
    summary:
      'After two years at HSBC, I moved from Pune to Houston for a Master’s in Computer Science, specializing in data analytics, then went straight into building manufacturing software at Foxconn.',
    sections: [
      {
        heading: 'Degree',
        items: ['Master of Science in Computer Science, University of Houston, Data Analytics track. Graduated May 2025.'],
      },
      {
        heading: 'Coursework',
        groups: [
          {
            name: 'Data Analytics track',
            items: ['Data Mining', 'Visualization', 'Artificial Intelligence', 'Digital Image Processing'],
          },
          {
            name: 'Data science & big data',
            items: ['Introduction to Data Science', 'Big Data Analytics', 'Statistical Methods in Research'],
          },
          {
            name: 'Systems & cloud',
            items: ['Cloud Computing', 'Computer Networks'],
          },
        ],
      },
      {
        heading: 'Alongside my studies',
        items: [
          'Office Assistant at the University of Houston (Oct 2023 – May 2025), working throughout the degree.',
          'Supported day-to-day office operations and kept administrative workflows running smoothly.',
          'Tracked data, prepared reports, and coordinated team activities.',
        ],
      },
    ],
    stack: [],
  },
  {
    id: 'hsbc',
    kind: 'work',
    role: 'Software Engineer',
    org: 'HSBC Software Development',
    place: 'Pune, India',
    period: 'Aug 2021 – Jul 2023',
    summary:
      'My first role out of college. I was on the user interface (UI) team for HSBC’s commercial-banking payment applications: the screens business customers use to send and manage payments across multiple countries.',
    sections: [
      {
        heading: 'What I built',
        items: [
          'React pages for commercial-banking payment applications, including US Zelle, Canada Real-Time Payments (RTP), and ACH (Automated Clearing House) transfers.',
          'Screens for different payment types across five markets: the US, Canada, the UK, Hong Kong, and Japan.',
          'Tealium analytics tags on React pages, feeding the usage reports and analytics dashboards the business relied on.',
        ],
      },
      {
        heading: 'What I owned',
        items: [
          'Subject Matter Expert (SME) for Alias Management, a project for creating and managing payment aliases. I was the go-to person on the team for how it worked.',
        ],
      },
      {
        heading: 'How the team worked',
        items: [
          'I was on the UI team within a larger Agile delivery group, coordinating sprint by sprint with the Java, API, and mainframe teams that powered the payments behind each screen.',
          'Changes shipped through CI/CD (continuous integration and continuous delivery) pipelines, with a dedicated release engineer handling production deployments.',
        ],
      },
    ],
    stack: ['React', 'JavaScript', 'Tealium', 'REST APIs', 'CI/CD', 'Agile'],
  },
  {
    id: 'cmr',
    kind: 'edu',
    role: 'B.Tech Computer Science',
    org: 'CMR Institute of Technology',
    place: 'Hyderabad, India',
    period: '2017 – 2021',
    summary:
      'A four-year Bachelor of Technology in Computer Science in Hyderabad, which led straight into my first engineering role at HSBC.',
    sections: [
      {
        heading: 'Degree',
        items: ['Bachelor of Technology (B.Tech) in Computer Science, CMR Institute of Technology, Hyderabad (affiliated to JNTU Hyderabad). 2017 – 2021.'],
      },
      {
        heading: 'Coursework',
        groups: [
          {
            name: 'Programming & software engineering',
            items: ['Computer Programming (C)', 'Data Structures', 'Object-Oriented Programming in Java', 'Scripting Languages', 'Linux Programming', 'Web Technologies', 'Mobile App Development (Android)', 'Software Engineering', 'Software Project Management'],
          },
          {
            name: 'Computer science foundations',
            items: ['Design & Analysis of Algorithms', 'Discrete Mathematics', 'Formal Languages & Automata Theory', 'Compiler Design', 'Operating Systems', 'Computer Networks', 'Computer Organization', 'Digital Logic Design'],
          },
          {
            name: 'Data & AI',
            items: ['Database Management Systems', 'Data Mining & Data Warehousing', 'Big Data Analytics', 'Machine Learning', 'Artificial Intelligence', 'Statistical & Numerical Methods'],
          },
          {
            name: 'Cloud, security & IoT',
            items: ['Cloud Computing', 'Cloud Application Development', 'Network Security & Cryptography', 'Ethical Hacking', 'Internet of Things (IoT)'],
          },
        ],
      },
      {
        heading: 'Before college',
        items: [
          'Intermediate (MPC: Mathematics, Physics, Chemistry), Sri Chaitanya Junior College, 2015 – 2017.',
          'Secondary School Certificate (SSC), St. Gabriel’s High School, 2015.',
        ],
      },
    ],
    stack: [],
  },
]

// Projects & case studies. Add your personal projects to the top of this list.
// Fields: title, context, problem, built, stack[], links? [{ label, url }]
export const projects = [
  {
    title: 'End-to-end serial-number traceability',
    context: 'Work case study · Foxconn',
    problem:
      'In AI-server manufacturing, every unit and component has to be traceable from the receiving dock to the shipping truck, and manual steps are where errors creep in.',
    built:
      'Full-stack workflows for material receiving, serial tracking, palletization, shipping validation, and automated labeling, backed by PostgreSQL business rules.',
    stack: ['Python', 'Django', 'FastAPI', 'React', 'PostgreSQL'],
  },
  {
    title: 'Connecting factory, warehouse & SAP systems',
    context: 'Work case study · Foxconn',
    problem:
      'Manufacturing Execution (MES), Warehouse Management (WMS), and SAP enterprise resource planning (ERP) systems each hold part of the truth. Data has to move between them cleanly, or inventory and shipments drift out of sync.',
    built:
      'REST APIs (standard web interfaces between systems) and integrations with stronger validation and downstream impact checks, improving data reliability across manufacturing systems.',
    stack: ['FastAPI', 'REST', 'SAP', 'PostgreSQL'],
  },
  {
    title: 'Practical AI over enterprise data',
    context: 'Exploration · AI & Model Context Protocol',
    problem:
      'Teams spend time hunting for operational answers that already exist in enterprise databases and APIs.',
    built:
      'Exploring AI agents that connect securely to enterprise APIs and structured data using Model Context Protocol (MCP), FastAPI, Large Language Models (LLMs), and Microsoft Copilot Studio.',
    stack: ['LLMs', 'MCP', 'FastAPI', 'Copilot Studio'],
  },
  {
    title: 'Database performance tuning in PostgreSQL',
    context: 'Work case study · Foxconn',
    problem:
      'Complex manufacturing data and business rules live in the database, and slow procedures hold up work on the floor.',
    built:
      'Optimized PL/pgSQL (PostgreSQL’s built-in programming language) procedures, functions, and queries that enforce business rules and protect data integrity.',
    stack: ['PostgreSQL', 'PL/pgSQL', 'SQL'],
  },
  {
    title: 'Multi-country payment interfaces',
    context: 'Work case study · HSBC',
    problem:
      'Commercial-banking clients send money through many payment types, such as Zelle, ACH (Automated Clearing House), and real-time payments, and each country has its own rules and formats.',
    built:
      'React pages for payment applications across the US, Canada, the UK, Hong Kong, and Japan, delivered in Agile sprints with the Java, API, and mainframe teams.',
    stack: ['React', 'JavaScript', 'REST APIs', 'Agile'],
  },
  {
    title: 'Payment alias management',
    context: 'Subject Matter Expert · HSBC',
    problem:
      'Payment aliases let customers pay and get paid using a simple identifier instead of full account details, so the system behind them has to be exactly right.',
    built:
      'Served as the Subject Matter Expert (SME) for Alias Management: the go-to person for how the application worked and how it should behave.',
    stack: ['React', 'Payments'],
  },
]

// Skills. `where`: F = Foxconn, H = HSBC, A = coursework / academic, X = exploring / learning
export const skillGroups = [
  {
    name: 'Languages',
    items: [
      { n: 'Python', where: ['F'] },
      { n: 'Java', where: ['A'] },
      { n: 'JavaScript', where: ['F', 'H'] },
      { n: 'TypeScript', where: ['X'] },
      { n: 'SQL', where: ['F', 'A'] },
      { n: 'PL/pgSQL', where: ['F'] },
    ],
  },
  {
    name: 'Frameworks',
    items: [
      { n: 'Django', where: ['F'] },
      { n: 'FastAPI', where: ['F'] },
      { n: 'React', where: ['F', 'H'] },
      { n: 'Node.js', where: ['X'] },
    ],
  },
  {
    name: 'Data & Integration',
    items: [
      { n: 'PostgreSQL', where: ['F'] },
      { n: 'MySQL', where: ['X'] },
      { n: 'MongoDB', where: ['X'] },
      { n: 'REST APIs', where: ['F', 'H'] },
      { n: 'SAP ERP', where: ['F'] },
      { n: 'Tealium', where: ['H'] },
    ],
  },
  {
    name: 'DevOps & Process',
    items: [
      { n: 'Docker', where: ['F'] },
      { n: 'GitLab CI/CD', where: ['F'] },
      { n: 'Jenkins', where: ['F'] },
      { n: 'Kubernetes', where: ['X'] },
      { n: 'Terraform', where: ['X'] },
      { n: 'Git', where: ['F', 'H'] },
      { n: 'Agile / Scrum', where: ['F', 'H'] },
    ],
  },
  {
    name: 'AI',
    items: [
      { n: 'LLMs', where: ['F', 'X'] },
      { n: 'MCP', where: ['F', 'X'] },
      { n: 'AI agents', where: ['F', 'X'] },
      { n: 'Copilot Studio', where: ['F'] },
      { n: 'AI-assisted development', where: ['F', 'X'] },
    ],
  },
]

export const skillLegend = {
  F: 'Foxconn',
  H: 'HSBC',
  A: 'Coursework',
  X: 'Exploring',
}

// Full names shown on hover for short labels (tags & skill chips)
export const glossary = {
  SQL: 'Structured Query Language: the language used to read and write database data',
  'PL/pgSQL': "PostgreSQL’s built-in programming language for logic that runs inside the database",
  REST: 'REST APIs: standard web interfaces that let software systems talk to each other',
  'REST APIs': 'Standard web interfaces that let software systems talk to each other',
  'REST API design': 'Designing the standard web interfaces that let software systems talk to each other',
  SAP: 'SAP: enterprise resource planning (ERP) software for inventory, finance, purchasing and more',
  'SAP ERP': 'SAP enterprise resource planning (ERP): business software for inventory, finance, purchasing and more',
  'GitLab CI/CD': 'Continuous Integration / Continuous Delivery: automated build, test and release pipelines',
  'CI/CD': 'Continuous Integration / Continuous Delivery: automated build, test and release pipelines',
  Agile: 'Agile: an iterative way of working in short sprints with frequent feedback',
  'Agile / Scrum': 'Agile: an iterative way of working in short sprints with frequent feedback',
  LLMs: 'Large Language Models: AI models that understand and generate text',
  MCP: 'Model Context Protocol: an open standard for securely connecting AI assistants to tools and data',
  'Copilot Studio': 'Microsoft Copilot Studio: a platform for building custom AI assistants',
  Tealium: 'Tealium: web analytics and customer-data platform',
}
