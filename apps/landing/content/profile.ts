export const builtProjects = [
  {
    name: "Ask My Docs",
    description:
      "Answers questions about uploaded documentation using GPT-OSS 20B via Groq.",
    url: "https://ai-tools-ask-my-docs-six.vercel.app",
  },
  {
    name: "Documentation Complexity Scorer",
    description: "Analyzes readability and complexity in technical content.",
    url: "https://ai-tools-docs-complexity-scorer.vercel.app",
  },
  {
    name: "Release Notes Generator",
    description: "Turns raw product inputs into structured release notes.",
    url: "https://ai-tools-release-notes-generator.vercel.app",
  },
  {
    name: "Portfolio AI assistant",
    description: "Answers questions about my experience on this site.",
    action: "ask",
  },
  {
    name: "Documentation QA Chrome extension",
    description: "Built with AI-assisted development for documentation checks.",
  },
  {
    name: "Documentation feedback routing",
    description:
      "Captures Help Center feedback in Google Sheets via Apps Script and routes it to Jira.",
  },
  {
    name: "Help Center extraction and migration automation",
    description:
      "Uses Python and CMS APIs for extraction, backups, analytics exports and migration prep.",
  },
] as const;

const facts = [
  ["13+", "yrs in docs"],
  ["4+", "yrs leading teams"],
  ["5", "products with in-app announcements"],
  [String(builtProjects.length), "AI tools & automations built"],
] as const;

const targets =
  "Head of Documentation · Technical Writing Manager · Senior Manager, Technical Writing";

export const profile = {
  name: "Adrian Raposo",
  status: "Open to documentation leadership roles",
  availability:
    "His notice period is 30 days, with an earlier start possible if needed.",
  headline:
    "I lead documentation for 200K+ monthly users, and build the AI that automates the busywork.",
  alternates: [
    "I lead the documentation behind a Help Center used by 200K+ people a month.",
    "2,500+ articles. 200K+ monthly users. One team, and a lot of automation.",
    "13 years in docs. Now I lead teams and build the AI tools that make writers faster.",
  ],
  pageTitle: "Adrian Raposo — Technical Documentation Leader & AI Builder",
  description: `Adrian Raposo leads documentation for 200K+ monthly users and builds AI tools. Open to roles including ${targets}.`,
  subline: "Technical Documentation Leader · Bengaluru",
  facts,
  keywordHint: "Select a skill area below ↓",
  targets,
  stats: facts,
  contacts: [
    ["raposo788@gmail.com", "mailto:raposo788@gmail.com"],
    ["LinkedIn", "https://linkedin.com/in/adrianraposo"],
    ["GitHub", "https://github.com/adrian-raposo"],
  ],
  intro:
    "I’m Adrian Raposo. I started in technical editing at Packt Publishing. Today I lead writers at Gainsight, manage our Help Center and build AI tools for documentation teams.",
  hint: "Scroll or use ← → to explore each release.",
  next: "I’m looking for my next documentation leadership role.",
  deepTitle: "Adrian Raposo — Career changelog",
  deepDescription:
    "Explore Adrian’s documentation career from Packt Publishing to Gainsight, with case studies, AI tools and published work.",
  ask: "Ask my AI",
  compare: "Compare to a JD",
  prompts: [
    {
      label: "For recruiters",
      items: [
        "Has Adrian managed a team?",
        "What AI tools has he built?",
        "Is he open to relocating or remote work?",
      ],
    },
    {
      label: "For hiring managers",
      items: [
        "How does Adrian approach documentation strategy?",
        "How does he lead writers?",
        "How did Adrian approach content migration?",
      ],
    },
  ],
} as const;

type Role = {
  version: string;
  company: string;
  dates: string;
  title: string;
  promotedFrom?: string;
  highlight: string;
  responsibilities: Record<string, string[]>;
  sample?: { name: string; url: string };
};

export const roles: Role[] = [
  {
    version: "v5.0",
    company: "Gainsight",
    dates: "2022–Present",
    title: "Team Lead, Technical Communications",
    highlight:
      "I lead technical writers and run a Help Center serving 200K+ monthly users.",
    responsibilities: {
      "Team leadership": [
        "Manage and mentor a team of technical writers while continuing to write and publish Gainsight PX documentation.",
        "Set documentation priorities, assign work and balance workloads against release schedules.",
        "Screen résumés, interview candidates, evaluate writing skills and onboard new writers.",
        "Conduct annual performance appraisals and build individual development plans with writers.",
        "Review drafts and coach writers on structure, clarity, formatting and editorial standards.",
      ],
      "Product documentation and releases": [
        "Own PX documentation and release delivery, including user guides, administrator instructions, configuration steps and release notes.",
        "After Gainsight acquired Skilljar, the writer covering Skilljar reported to me. I reviewed the documentation and occasionally wrote it myself.",
        "Review documentation, UX copy and release communications across four enterprise SaaS products.",
        "Work with Product and Engineering to verify new features and turn requirements into customer instructions.",
        "Walk through features, test usability and suggest clearer product copy and design changes before release.",
        "Reorganized the Knowledge Center Bot article around user tasks, with persona tags, action cues, tables, updated visuals and GIFs.",
      ],
      "Help Center operations": [
        "Administer the Gainsight Help Center and its NICE CXone Expert publishing workflows.",
        "Maintain categories, taxonomy, metadata and reusable content so writers can update shared instructions in one place.",
        "Created redesign wireframes and worked with Product, Marketing and Design on navigation, search and branding.",
        "Made release notes easier to find and removed outdated product information.",
        "Explored collapsible navigation and localized content, then adjusted the redesign scope to fit the budget.",
        "Evaluate documentation platforms, run proofs of concept and recommend tools based on team and product needs.",
      ],
      "Analytics and content health": [
        "Use traffic, article ratings and customer feedback to prioritize updates.",
        "Review search terms, broken links, stale images and gaps in documentation.",
        "Set retirement criteria based on content age, relevance and usage.",
        "Used AI-assisted workflows to add SEO metadata to 350+ articles.",
        "Exported roughly seven to eight years of historical Help Center analytics.",
      ],
      "Migration and feedback automation": [
        "Used Python, CMS APIs and Claude Cowork to extract and back up articles and automate transfers to structured Google Docs.",
        "Identified obsolete and restricted content and prepared the site for a planned move to Document360.",
        "Built a JavaScript feedback form that captures article feedback in Google Sheets and uses Apps Script to route it to Jira.",
        "Explored agent-assisted feedback processing with Claude Cowork. AI recommendations for article changes remain a planned enhancement.",
      ],
      "Digital adoption and training": [
        "Evaluated and introduced Gainsight PX and Whatfix for digital adoption.",
        "Led in-app onboarding, contextual help and feature guidance across five products.",
        "Built HTML and CSS release announcements in Gainsight PX and worked with Product Operations and Marketing on copy, visuals, testing and launch.",
        "Created tutorial videos and learning materials to complement written guides.",
        "Delivered product training to sales teams and customers, including on-site sessions.",
      ],
      "AI adoption and development": [
        "Served as the documentation team’s GenAI representative, tested use cases and helped writers adopt reusable prompts.",
        "Developed custom GPTs and Claude Skills for first drafts from product requirements, release communications and editorial checks.",
        "Built a Chrome extension for documentation QA using AI-assisted development.",
        "Worked on a documentation quality assistant for checking drafts against internal style guidance. It was still in development.",
        "Built a release notes converter and GenSearch, an internal knowledge base search tool.",
        "Experimented with a Slack Q&A bot, customer-facing AI experiences and content structures that help language models retrieve information.",
        "Explored AI-assisted HTML and CSS and generated visual assets for in-app guidance.",
      ],
    },
    sample: {
      name: "Gainsight PX documentation",
      url: "https://support.gainsight.com/PX",
    },
  },
  {
    version: "v4.0",
    company: "Odessa",
    dates: "2019–2022",
    title: "Lead Technical Writer",
    promotedFrom: "Associate Lead – Technical Writer",
    highlight:
      "I created guides, videos and e-learning for asset finance and leasing software.",
    responsibilities: {
      "Product documentation": [
        "Explained asset finance and leasing workflows in user manuals, technical notes and online help.",
        "Wrote troubleshooting guides and FAQs to help customers resolve product issues.",
        "Worked with developers, designers and product managers to verify how features worked and keep the documentation current.",
      ],
      "Releases and UX writing": [
        "Translated technical changes into customer-facing release notes.",
        "Contributed copy for tooltips, error messages and other interface text.",
      ],
      "Video and e-learning": [
        "Scripted, recorded, narrated and edited roughly 20–30 product videos for customers and internal teams.",
        "Developed e-learning courses that paired product demonstrations with written guidance.",
      ],
    },
  },
  {
    version: "v3.0",
    company: "Wipro",
    dates: "2017–2019",
    title: "Assistant Manager",
    highlight:
      "I owned product documentation and contributed UX copy for Wipro Harmony.",
    responsibilities: {
      "Product documentation": [
        "Managed the documentation lifecycle for Wipro Harmony, a business process transformation tool.",
        "Explained product features and how customers could apply them in their work.",
        "Reviewed and updated existing content as the software evolved.",
      ],
      "UX writing and customer enablement": [
        "Created at least 70 videos.",
        "Wrote user-facing copy to explain functionality within the product.",
        "Kept the language in product guidance consistent with the documentation customers used for support.",
      ],
    },
  },
  {
    version: "v2.0",
    company: "Justdial",
    dates: "2015–2017",
    title: "Senior Technical Content Writer",
    promotedFrom: "Technical Content Writer",
    highlight:
      "I established the JD Omni documentation practice and supported sales training.",
    responsibilities: {
      "Building the documentation practice": [
        "Set up the JD Omni documentation function and designed its information architecture from scratch.",
        "Wrote and maintained technical content explaining how to use the product.",
        "Recruited and informally managed technical writers for JD Omni.",
      ],
      "Sales and customer communication": [
        "Created roughly 20–30 videos.",
        "Supported sales training so the team could explain JD Omni features to customers.",
        "Created customer communications and managed email and SMS marketing campaigns.",
      ],
      Recognition: [
        "Received the ACE Achiever of the Year award for my work on product documentation.",
      ],
    },
    sample: { name: "JD Omni support", url: "https://www.jdomni.com/support" },
  },
  {
    version: "v1.0",
    company: "Packt Publishing",
    dates: "2013–2015",
    title: "Content Development Editor",
    promotedFrom: "Technical Editor",
    highlight:
      "I worked with authors and reviewers to make technical books easier to follow.",
    responsibilities: {
      "Technical editing": [
        "Edited technical manuscripts for clarity, consistency and presentation.",
        "Worked with technical reviewers to identify material that needed clarification.",
      ],
      "Content development": [
        "Collaborated with authors and subject matter experts to refine explanations for readers.",
        "Helped prepare technical books and learning materials for publication.",
      ],
    },
  },
];
export const announcements = [
  { id: "fTwAgYxG8To", title: "In-App Release Announcement 1" },
  { id: "bZqYg6MuujM", title: "In-App Release Announcement 2" },
];
export const studies = [
  {
    path: "Documentation / Migration",
    title: "Automating Help Center migrations",
    approach: "I used AI workflows to migrate Help Center articles.",
    outcome: "Help Center articles were extracted into structured Google Docs.",
    link: "https://support.gainsight.com/PX",
    label: "Read Gainsight PX docs",
  },
  {
    path: "Digital adoption / Gainsight PX",
    title: "Release notes inside the product",
    approach:
      "I built in-app release announcements in Gainsight PX using HTML and CSS.",
    outcome: "Five products use the announcements.",
    link: "https://www.youtube.com/watch?v=" + announcements[0].id,
    label: "Watch an announcement",
  },
];
export const panels = [
  { id: "home", name: "Home" },
  { id: "about", name: "About Me" },
  { id: "career", name: "Career" },
  { id: "tools", name: "AI Tools" },
  { id: "portfolio", name: "Portfolio" },
  { id: "skills", name: "Skills" },
  { id: "contact", name: "Contact" },
];
export const samples = [
  ["Gainsight PX documentation", "https://support.gainsight.com/PX"],
  ["JD Omni support", "https://www.jdomni.com/support"],
  ...announcements.map(({ id, title }) => [
    title,
    "https://www.youtube.com/watch?v=" + id,
  ]),
  ["Lease Rebook Workflow", "https://www.youtube.com/watch?v=ViuQEekACQg"],
  ["Logging into LeaseWave", "https://www.youtube.com/watch?v=ZwfV7bQLpJk"],
  ["OKR Explainer", "https://www.youtube.com/watch?v=KwDfSn5taXk"],
  [
    "Guidelines for Manager Evaluation",
    "https://www.youtube.com/watch?v=tfKBH9tMhGk",
  ],
  [
    "Making Payments in Customer Portal",
    "https://www.youtube.com/watch?v=4LcyQc4sgWY",
  ],
  [
    "Accessing LeaseWave Journeys",
    "https://www.youtube.com/watch?v=pmdIwS6xEdo",
  ],
  ["POSH Overview", "https://www.youtube.com/watch?v=hO-6b0bQj9I"],
  [
    "Writing an Effective Feedback",
    "https://www.youtube.com/watch?v=c1i2ChRCiDM",
  ],
  ["Annual Review Process", "https://www.youtube.com/watch?v=iH1T5swN6O4"],
  ["Having Effective Meetings", "https://www.youtube.com/watch?v=wgqQo3RvdBw"],
  ["Introduction to Leasing MQ", "https://www.youtube.com/watch?v=Fy5sgsjCp3U"],
];

type Keyword = {
  group: string;
  label: string;
  prompt: string;
  evidence: string;
};
function keyword<T extends string>(
  group: string,
  label: T,
  evidence: string,
  prompt?: string,
): Keyword & { label: T } {
  return {
    group,
    label,
    evidence,
    prompt: prompt ?? "Tell me about Adrian’s experience with " + label + ".",
  };
}
export const keywords = [
  // TODO: confirm with Adrian
  keyword(
    "Leadership",
    "Team leadership",
    "Leads technical writers at Gainsight and served as the team’s GenAI representative.",
    "How does Adrian lead his team of technical writers?",
  ),
  // TODO: confirm with Adrian
  keyword(
    "Leadership",
    "People management",
    "4+ years managing direct reports at Gainsight, from onboarding to annual performance reviews.",
    "How does Adrian support the growth of his direct reports?",
  ),
  // TODO: confirm with Adrian
  keyword(
    "Leadership",
    "Documentation strategy",
    "Connects information architecture and content governance to product adoption and support needs.",
    "How does Adrian connect documentation strategy to business goals?",
  ),
  keyword(
    "Leadership",
    "Hiring & mentoring",
    "I recruited and informally managed writers at Justdial. At Gainsight, I hire and mentor writers who report to me and conduct their annual reviews.",
    "What experience does Adrian have hiring and mentoring writers?",
  ),
  // TODO: confirm with Adrian
  keyword(
    "Content",
    "Content operations",
    "Publishes Gainsight PX documentation each sprint and built a feedback workflow from Google Sheets to Jira.",
  ),
  // TODO: confirm with Adrian
  keyword(
    "Content",
    "Information architecture",
    "Built the full information architecture for JD Omni from scratch.",
  ),
  // TODO: confirm with Adrian
  keyword(
    "Content",
    "Help Center management",
    "Administers the Gainsight Help Center serving 200K+ monthly users.",
    "How does Adrian manage the Help Center?",
  ),
  // TODO: confirm with Adrian
  keyword(
    "Content",
    "Release notes",
    "Writes PX release notes every sprint; also built a Release Notes Generator tool.",
    "How has Adrian improved the release notes workflow?",
  ),
  // TODO: confirm with Adrian
  keyword(
    "Content",
    "Content migration",
    "Automated extraction and backups with Python and CMS APIs, and prepared content for a move to Document360.",
  ),
  // TODO: confirm with Adrian
  keyword(
    "AI",
    "AI & automation",
    "Uses Claude Cowork, Python and CMS APIs to automate Help Center operations and process feedback.",
    "How has Adrian used AI to automate documentation work?",
  ),
  // TODO: confirm with Adrian
  keyword(
    "AI",
    "Prompt engineering",
    "Built reusable prompt libraries, custom GPTs and Claude Skills for drafting from PRDs and supporting editorial review.",
  ),
  // TODO: confirm with Adrian
  keyword(
    "AI",
    "LLM workflows",
    "Built 7 AI tools and automations: three live apps, this site's AI assistant, and documentation tooling for Gainsight's Help Center.",
    "What LLM workflows has Adrian built?",
  ),
  // TODO: confirm with Adrian
  keyword(
    "Digital adoption",
    "In-app guidance",
    "Designed and launched in-app release announcements now used by five products.",
  ),
  // TODO: confirm with Adrian
  keyword(
    "Digital adoption",
    "Gainsight PX",
    "Built the HTML and CSS for in-app announcements in Gainsight PX and leads its documentation.",
    "What has Adrian built in Gainsight PX?",
  ),
  // TODO: confirm with Adrian
  keyword(
    "Digital adoption",
    "Pendo",
    "Has used Pendo for digital adoption.",
    "What experience does Adrian have with Pendo?",
  ),
  // TODO: confirm with Adrian
  keyword(
    "Digital adoption",
    "Whatfix",
    "Implemented in-app guidance with Whatfix and Gainsight PX.",
    "How has Adrian used Whatfix for digital adoption?",
  ),
  // TODO: confirm with Adrian
  keyword(
    "Media & learning",
    "Video production",
    "Scripted, recorded, voiced and edited tutorial and training videos end to end in Adobe Premiere Pro.",
  ),
  // TODO: confirm with Adrian
  keyword(
    "Media & learning",
    "E-learning",
    "Created e-learning courses in Adobe Captivate and published them to an LMS.",
  ),
  // TODO: confirm with Adrian
  keyword(
    "Media & learning",
    "LMS",
    "Used Skilljar, reviewed its documentation and occasionally wrote it.",
    "What experience does Adrian have with learning management systems?",
  ),
  keyword(
    "Data",
    "Content analytics",
    "I use article traffic, ratings and reader feedback to decide which guides to update first.",
    "How does Adrian use analytics to improve documentation?",
  ),
  keyword(
    "Data",
    "Search analysis",
    "I review what customers search for in the Help Center to spot gaps in our guides.",
    "How does Adrian use Help Center search terms?",
  ),
  keyword(
    "Data",
    "Feedback automation",
    "I built a form that captures article feedback in Google Sheets and routes it to Jira.",
    "How does Adrian collect and route article feedback?",
  ),
  keyword(
    "Data",
    "Content audits",
    "I exported 7–8 years of Help Center analytics and set criteria for retiring articles based on age, usage and relevance.",
    "How does Adrian decide which articles to retire?",
  ),
  keyword(
    "Data",
    "SEO",
    "I used AI to help add SEO metadata to 350+ Help Center articles.",
    "How has Adrian used SEO in Help Center content?",
  ),
];

export const about = {
  headline: "I still write.",
  secondLine: "It makes me a better manager.",
  intro:
    "I started out editing technical books at Packt. Later, I built a documentation practice at Justdial. These days, I lead writers at Gainsight and still own the docs for Gainsight PX.",
};
