// Wording that belongs to the ledger design only. Facts still come from src/data.js;
// the figures below restate the Benekiva result listed in the experience section.
export const hero = {
  kicker: 'Full-stack developer in',
  headline: 'I build claims management software and web apps for Fortune 500 clients',
  sub: 'More than six years of end-to-end work on cloud SaaS for insurance claims and multilingual web apps.',
}

export const record = {
  title: 'Claims and servicing call volume',
  sub: 'One key client at Benekiva, after my configurations',
  period: 'June 2021 – Present',
  before: { label: 'Before', value: '100%' },
  after: { label: 'After', value: '40–50%' },
  figures: [
    { value: '50–60%', label: 'fewer claims and servicing calls', lead: true },
    { value: '$400K+', label: 'saved for that client' },
    { value: '1M', label: 'minutes moved to complex work' },
  ],
}

export const about =
  "I'm a full-stack developer with more than six years of end-to-end experience building cloud SaaS products, data-driven claims management systems and responsive web apps for Fortune 500 clients. I work in Agile and Scrum teams across functions, and the configurations I ship have cut costs and helped systems scale."

// Where each figure in data.js `stats` comes from, keyed by its label.
export const statNotes = {
  'Fortune 500 clients served': 'across 30 projects at Willis Towers Watson',
  'Client savings delivered': 'one key client at Benekiva',
  'Delivery accuracy rate': 'on those 30 projects',
}

export const contact = {
  headline: 'Open to full-stack roles and freelance projects',
  text: "I'm also glad to talk through an interesting engineering problem. Email is the fastest way to reach me.",
  action: 'Email me',
}
