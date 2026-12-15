export const profile = {
  name: 'John Renzo Sabado',
  title: 'Full-Stack Software Developer',
  location: 'Toronto, Ontario',
  email: 'john.renzo.sabado@gmail.com',
  phone: '+1-437-441-0508',
  linkedin: 'https://www.linkedin.com/in/john-renzo-sabado/',
  summary:
    'Results-driven full-stack developer with 6+ years of end-to-end experience building cloud SaaS products, data-driven claims management systems, and responsive web apps for Fortune 500 clients. Strong in analytical problem-solving, cross-functional collaboration, and Agile/Scrum delivery — with a track record of shipping configurations that cut costs and scaled systems.',
  tagline: 'I build scalable, client-centric web applications — from claims SaaS platforms to multilingual apps for Fortune 500 companies.',
}

export const stats = [
  { value: '6+', label: 'Years experience' },
  { value: '50+', label: 'Fortune 500 clients served' },
  { value: '$400K+', label: 'Client savings delivered' },
  { value: '96.6%', label: 'Delivery accuracy rate' },
]

export const experience = [
  {
    company: 'Benekiva',
    sub: 'EXL Partner · Claims Management',
    location: 'West Des Moines, Iowa, USA',
    role: 'Senior Software Configuration Analyst',
    period: 'June 2021 – Present',
    stack: ['Angular', 'TypeScript', 'MongoDB', 'Express.js', 'Node.js', 'REST API', 'Webhooks', 'Selenium', 'Docker', 'Kubernetes', 'CI/CD', 'Cloud SaaS'],
    points: [
      'Developed an end-to-end, data-driven claims management app in a cloud-based SaaS setup serving 6 simultaneous clients.',
      'Created configurations that reduced claims and servicing call volumes by 50–60% for a key client, saving over $400,000 and reallocating 1M minutes to complex work.',
      'Achieved 30% faster app configuration through proactive monitoring, troubleshooting, and strategic solutions delivered to global teams.',
      'Implemented microservices via Docker and Kubernetes with streamlined Jenkins/Bitbucket CI/CD pipelines.',
      'Built KPI reports and CMDB audit dashboards in JIRA; mentored and trained new hires.',
    ],
  },
  {
    company: 'Willis Towers Watson',
    sub: 'Global Advisory, Broking & Solutions',
    location: 'Arlington, Virginia, USA',
    role: 'Data Analyst',
    period: 'January 2021 – June 2021',
    stack: ['Excel', 'VBA', 'MS Access', 'Power BI', 'SQL', 'Selenium', 'Cucumber', 'BDD'],
    points: [
      'Refined software output accuracy for compensation and reward management, improving data structuring and analysis by 15%.',
      'Produced salary benchmarking reports that improved decision-making efficiency by 20%.',
      'Enhanced database integrity by 35% through data cleansing, handling, and transformation.',
      "Selected for WTW's exclusive Talent Lab Program — intensive 1:1 training in BDD automation testing with Selenium and Cucumber.",
    ],
  },
  {
    company: 'Willis Towers Watson',
    sub: 'Application Configuration · Junior → Senior in 18 months',
    location: 'Arlington, Virginia, USA',
    role: 'Senior Application Configuration Analyst',
    period: 'May 2017 – December 2020',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'jQuery', 'AJAX', 'Vue.js', 'PHP', 'PERL', 'SQL', 'Socket.IO', 'Dundas BI', 'Informatica'],
    points: [
      'Developed and deployed complex, responsive multilingual web apps for 50 Fortune 500 clients across 30 major projects at a 96.6% accuracy rate, with ADA compliance for global audiences.',
      'Built the EJM (Engage Job Management) tool to manage peak-season server loads, improving overall performance by 50% during critical business periods.',
      'Served as SME for Dundas BI analytics, Confirmit hierarchy management, and Informatica Cloud data integration.',
      'Promoted from Junior to Senior in 18 months; maintained strict ISO 9001/27001, SOC2, HIPAA, and GDPR compliance.',
    ],
  },
]

export const skills = [
  {
    group: 'Frontend',
    items: ['React', 'Angular', 'Vue.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind', 'Bootstrap', 'jQuery'],
  },
  {
    group: 'Backend & Data',
    items: ['Node.js', 'Express.js', 'REST APIs', 'Webhooks', 'SQL', 'MongoDB', 'JSON', 'XML', 'PHP', 'Apex'],
  },
  {
    group: 'DevOps & Cloud',
    items: ['AWS EC2', 'Azure', 'Docker', 'Kubernetes', 'Jenkins', 'Bitbucket', 'CI/CD', 'Git/GitHub'],
  },
  {
    group: 'Testing & QA',
    items: ['Selenium WebDriver', 'Gherkin', 'Cucumber', 'BDD', 'SDLC / STLC', 'Test Cases', 'Acceptance Criteria'],
  },
  {
    group: 'Data & Analysis',
    items: ['Tableau', 'Power BI', 'Dundas BI', 'Data Visualization', 'Root-Cause Analysis', 'SWOT', 'Business Analysis'],
  },
  {
    group: 'Process & Tools',
    items: ['Agile / Scrum', 'JIRA', 'Trello', 'Notion', 'Configuration Management', 'Release Planning', 'Microservices'],
  },
]

export const projects = [
  {
    name: 'SureSource International',
    role: 'Full-Stack Developer (Freelance)',
    period: 'July 2019 – Present',
    url: 'http://suresource-inc.com/',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'jQuery', 'PHP', 'SQL', 'CI/CD', 'GitHub Actions', 'SEO', 'Figma'],
    description: 'Ongoing full-stack development and maintenance for an international sourcing company, covering frontend, backend, deployment pipelines, and SEO.',
  },
  {
    name: 'UNESCO Philippines',
    role: 'Web Developer · Inventive Media',
    period: 'Feb – Apr 2017',
    url: 'https://www.unesco.gov.ph/',
    stack: ['WordPress', 'HTML5', 'CSS3', 'JavaScript', 'PHP', 'Bootstrap', 'SEO'],
    description: 'Built the official UNESCO Philippines website with a WordPress CMS, responsive design, and SEO optimization.',
  },
  {
    name: 'PHIVOLCS',
    role: 'Web Developer · Inventive Media',
    period: 'Dec 2016 – Apr 2017',
    url: 'https://www.phivolcs.dost.gov.ph/',
    stack: ['Joomla', 'HTML5', 'CSS3', 'JavaScript', 'PHP', 'OOP', 'Bootstrap', 'SEO'],
    description: 'Developed the Philippine Institute of Volcanology and Seismology website on a Joomla CMS with object-oriented PHP.',
  },
]

// Initiatives & smaller builds — internal tools, experiments, and contributions.
export const initiatives = [
  {
    name: 'EJM — Engage Job Management Tool',
    context: 'Willis Towers Watson · Internal Tool',
    stack: ['JavaScript', 'PHP', 'SQL', 'Socket.IO'],
    description:
      'Built a tool to monitor and manage spiking server loads during peak business seasons, keeping the Employee Engagement platform running uninterrupted and improving overall performance by 50%.',
  },
  {
    name: 'State-Specific Rule Config Guide & Tracker',
    context: 'Benekiva · Process & Documentation',
    stack: ['MongoDB', 'Documentation', 'QA'],
    description:
      'Created a comprehensive guide and tracking file for configuring and testing state-specific rules in insurance claims — now adopted as the standard across all client environments.',
  },
  {
    name: 'New Claims Product Configuration',
    context: 'Benekiva · Product Initiative',
    stack: ['Angular', 'Node.js', 'REST API'],
    description:
      'Designed and configured an innovative new product that streamlined the claims workflow and opened up new business, optimizing sales for the app.',
  },
  {
    name: 'Server Load Management Task Force',
    context: 'Willis Towers Watson · Leadership',
    stack: ['Monitoring', 'Performance', 'DevOps'],
    description:
      'Led the task force assigned to monitor and manage increased server loads during peak seasons, coordinating across teams to safeguard platform stability.',
  },
]

// Personal / pet projects — edit descriptions, tech, and links as you like.
export const petProjects = [
  {
    name: 'Wealthie',
    tagline: 'Personal finance tracker',
    stack: ['React', 'Node.js', 'MongoDB'],
    url: '',
    description:
      'A personal finance app for tracking net worth, budgets, and spending trends over time.',
  },
  {
    name: 'py-tools',
    tagline: 'Python utility scripts',
    stack: ['Python', 'CLI', 'Automation'],
    url: '',
    description:
      'A grab-bag of Python command-line tools and automation scripts for everyday developer tasks.',
  },
  {
    name: 'Roomie',
    tagline: 'Roommate & shared expenses',
    stack: ['React', 'Express.js', 'SQL'],
    url: '',
    description:
      'An app for managing roommates, splitting shared expenses, and tracking household chores.',
  },
  {
    name: 'Warehouse / Print Management',
    tagline: 'Inventory & print jobs',
    stack: ['Node.js', 'SQL', 'REST API'],
    url: '',
    description:
      'A system for managing warehouse inventory alongside print job queues and fulfillment tracking.',
  },
  {
    name: 'Daycare Employee Management',
    tagline: 'Staff scheduling & records',
    stack: ['React', 'Node.js', 'MongoDB'],
    url: '',
    description:
      'A management tool for daycare staff scheduling, attendance, and employee records.',
  },
]

// Placeholder testimonials — replace text/name/role/company with real ones.
export const testimonials = [
  {
    quote:
      'Renzo consistently turned ambiguous client requirements into clean, reliable configurations. His work cut our servicing call volume dramatically and the documentation he left behind is now our team standard.',
    name: 'Jane Doe',
    role: 'Engineering Manager',
    company: 'Benekiva',
  },
  {
    quote:
      "One of the most dependable developers I've worked with. He shipped complex multilingual apps for Fortune 500 clients on tight deadlines and never let quality slip.",
    name: 'John Smith',
    role: 'Delivery Lead',
    company: 'Willis Towers Watson',
  },
  {
    quote:
      'Renzo took our freelance project from concept to launch end-to-end — frontend, backend, and deployment. Responsive, communicative, and genuinely invested in the outcome.',
    name: 'Maria Santos',
    role: 'Founder',
    company: 'SureSource International',
  },
  {
    quote:
      'Great mentor to new hires and a calm problem-solver under pressure. When peak-season server loads threatened our platform, his tooling kept everything running.',
    name: 'Alex Chen',
    role: 'Product Owner',
    company: 'Former Colleague',
  },
]

export const certifications = [
  'Agile Principles and Methodologies',
  'Root Cause Analysis',
  'Behavior-Driven Development',
  'Git for Teams',
  'Planning and Releasing Software with Jira',
  'Getting Grounded on Analytics',
  'XML Essential Training',
  'Software Testing Fundamentals',
]

export const education = {
  degree: 'Bachelor of Science in Information Technology',
  school: 'The National Teachers College, Philippines',
  year: 'June 2017',
}
