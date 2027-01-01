/**
 * SINC's products: the one place where the product directory (/product), the product pages
 * (/product/<slug>), their search tags, structured data, sitemap entries and llms.txt get their facts.
 *
 * To add a product: put its images in assets-original/products/ (names are explained in
 * scripts/build-product-images.mjs), run `npm run images`, and add an entry below.
 * Nothing else needs to change: the address is /product/<slug>.
 *
 * Only publish what has been checked. Leave a field out (or undefined) when it is not known:
 * the pages then simply don't show it. Open questions for SINC are marked TODO(SINC).
 * Everything here was checked on 1 January 2027 against the live products and their public source code.
 */
export type ProductTone = "blue" | "ink" | "red";

export interface Screenshot {
  /** file name in public/images/products/ without size and extension */
  image: string;
  alt: string;
  caption?: string;
}

export interface Product {
  id: string;
  /** the last part of the page address: /product/<slug> */
  slug: string;
  name: string;
  /** other spellings people search for, including the product's own */
  alternateNames?: string[];
  tagline: string;
  shortDescription: string;
  /** one paragraph per entry */
  fullDescription: string[];
  category: string;
  /** Google's category for the structured data (schema.org SoftwareApplication) */
  applicationCategory: "SocialNetworkingApplication" | "BusinessApplication" | "EducationalApplication" | "DeveloperApplication" | "UtilitiesApplication";
  /** development status; only when SINC has confirmed it */
  status?: string;
  /** who can sign in */
  access?: string;
  websiteUrl?: string;
  /** public repositories only; without one the page says the source code is not public */
  githubUrl?: string;
  documentationUrl?: string;
  features: { title: string; text: string }[];
  /** who uses it, and for what */
  useCases: { title: string; text: string }[];
  coverImage?: Screenshot;
  screenshots?: Screenshot[];
  /** shown under the screenshots, e.g. that the data in them is invented */
  screenshotNote?: string;
  /** colour family of the product's own logo */
  tone: ProductTone;
  seoTitle: string;
  seoDescription: string;
  /** day the facts below last changed (YYYY-MM-DD); goes into the sitemap */
  lastUpdated: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "sinc-app",
    slug: "sinc-app",
    name: "SINC App",
    alternateNames: ["SINC web app"],
    tagline: "Where ambition finds its people",
    shortDescription: "The social platform of the SINC community. Share your work, join communities for your field, and message the people you want to build with.",
    fullDescription: [
      "SINC App is a professional network where builders, designers and researchers share work, join domain communities and message each other. It is where the SINC community meets online.",
      "You post to a feed that can be filtered by topic, ask questions in the channels of your field, and keep a profile that shows what you have studied, built and achieved.",
    ],
    category: "Community / Social Platform",
    applicationCategory: "SocialNetworkingApplication",
    status: undefined, // TODO(SINC): confirm the status. Sign-up works at web.sincommunity.in, but the home page still says "Building, releasing soon".
    access: "Anyone aged 18 or over can create an account, with an email address or Google.",
    websiteUrl: "https://web.sincommunity.in",
    githubUrl: "https://github.com/sivakumarelango10-art/sinc-app",
    documentationUrl: undefined, // TODO(SINC): no public help or documentation page exists yet
    features: [
      { title: "A feed by topic", text: "Posts from the community, filtered by fields such as tech, design, AI, business and research." },
      { title: "Domain communities", text: "Twelve communities, from Machine Learning to Food. Each has channels for general talk, for doubts, and for work and jobs." },
      { title: "24-hour updates", text: "Short updates about what you are working on that disappear after a day." },
      { title: "Profiles with substance", text: "Experience, education, projects, certifications, achievements and skills in one place." },
      { title: "Messages", text: "One-to-one and group conversations with the people you meet." },
      { title: "Privacy and safety", text: "Private profiles, approval of followers, blocking and reporting, and deletion of your account from inside the app." },
    ],
    useCases: [
      { title: "Students and early builders", text: "Ask for help in a field you are learning, and show the projects you have made." },
      { title: "Designers, developers and researchers", text: "Share work with people who understand it and hear what they think." },
      { title: "People starting something", text: "Find collaborators and post openings in the Work & Jobs channels." },
    ],
    coverImage: { image: "sinc-app-sign-in", alt: "The SINC App sign-in page with the line “Where ambition finds its people” beside photos of people designing, building a robot car and studying" },
    screenshots: undefined, // TODO(SINC): supply current screenshots of the feed, a domain community and messages, without real members' data
    tone: "blue",
    seoTitle: "SINC App | Official Product by SINC",
    seoDescription: "SINC App is the official social platform of the SINC community: share work, join communities for your field and message people to build with.",
    lastUpdated: "2027-01-01",
  },
  {
    id: "teamsinc",
    slug: "teamsinc",
    name: "TeamSINC",
    alternateNames: ["TeamSinc", "Team Sinc"],
    tagline: "The workspace behind SINC",
    shortDescription: "The private workspace of the SINC team. Tasks, daily plans, projects, meetings, attendance and chat sit next to each other.",
    fullDescription: [
      "TeamSINC is the workspace that the SINC team builds for itself. Tasks, daily plans, projects, meetings, attendance and chat sit next to each other, so nobody has to ask where something is.",
      "An AI Copilot answers questions from live data and can create tasks, plan meetings or send messages, always with the rights of the person who asks.",
    ],
    category: "Team Collaboration",
    applicationCategory: "BusinessApplication",
    status: "In use by the SINC team",
    access: "Registered members and invited clients of SINC, with a Google account. There is no public sign-up.",
    websiteUrl: "https://team.sincommunity.in",
    githubUrl: "https://github.com/sivakumarelango10-art/teamsinc",
    documentationUrl: "https://team.sincommunity.in/help",
    features: [
      { title: "Tasks and daily plans", text: "Each task has one person, a priority and a due date. The daily plan says who works on what today." },
      { title: "Projects", text: "A lead, a team, milestones and linked tasks, with a clear sign when a project falls behind." },
      { title: "Meetings and calls", text: "Invitations, a shared calendar, notes and action items. Voice and video calls run in the browser." },
      { title: "Chat", text: "One-to-one chats, channels and private groups, with files, voice messages, polls and mentions." },
      { title: "AI Copilot", text: "Ask what is late or have a task created. It asks first when something is unclear or affects several people." },
      { title: "Requests and approvals", text: "Leave, budgets, equipment and timesheets are decided in one place, and every decision stays on record." },
    ],
    useCases: [
      { title: "Team members", text: "See today’s work, report progress and hand a task over when you are away." },
      { title: "Admins and project leads", text: "Plan the work, follow projects and sort bug reports into tasks." },
      { title: "Invited clients", text: "Follow shared work through a portal of their own." },
    ],
    coverImage: { image: "teamsinc-overview", alt: "TeamSINC admin dashboard with counts of created, assigned and completed tasks, quick actions and a list of current work" },
    screenshots: [
      { image: "teamsinc-tasks", alt: "TeamSINC task list with cards showing priority, department, person and due date", caption: "Tasks, each with one responsible person" },
      { image: "teamsinc-plan", alt: "TeamSINC daily plan with one card per team member and the progress of their tasks", caption: "The daily plan of the team" },
      { image: "teamsinc-project", alt: "TeamSINC project page marked at risk, with progress, open tasks and upcoming milestones", caption: "A project with progress and milestones" },
      { image: "teamsinc-chat", alt: "TeamSINC team chat with channels, groups and direct messages in a sidebar", caption: "Team chat with channels and groups" },
    ],
    screenshotNote: "The pictures show the real app. The people, projects and messages in them are invented.",
    tone: "ink",
    seoTitle: "TeamSINC | Team Collaboration by SINC",
    seoDescription: "TeamSINC is the official team workspace by SINC for tasks, daily plans, projects, meetings and chat, with an AI Copilot. See what it does.",
    lastUpdated: "2027-01-01",
  },
  {
    id: "sinclearn",
    slug: "sinclearn",
    name: "SINCLearn",
    alternateNames: ["Sinc Learn", "SINC Learn"],
    tagline: "Learn programming by writing code",
    shortDescription: "A coding practice platform for students. Read a lesson, write your solution in the browser, and check it against automated test cases.",
    fullDescription: [
      "SINCLearn is an online coding practice platform for students. Courses explain each idea with theory, worked examples and code, from variables and loops to data structures, algorithms and dynamic programming.",
      "The coding track then gives you problems on the same ground. You solve them in a full code editor in the browser, with nothing to install.",
    ],
    category: "Education / Learning",
    applicationCategory: "EducationalApplication",
    status: undefined, // TODO(SINC): confirm the status (for example "Live")
    access: "Registered students, mentors and campus staff, with a Google account.",
    websiteUrl: "https://learn.sincommunity.in",
    githubUrl: "https://github.com/sivakumarelango10-art/SincLearn",
    documentationUrl: undefined, // TODO(SINC): no public help or documentation page exists yet
    features: [
      { title: "Courses, topic by topic", text: "Lessons with theory and worked examples, from first programs to trees, graphs and object-oriented programming." },
      { title: "Code in the browser", text: "Write and run Python, Java, C++ and Node.js in a full code editor." },
      { title: "Automated test cases", text: "Try the sample cases or your own input, then submit to be checked against hidden cases that cover the edges." },
      { title: "Progress you can see", text: "Solved problems earn XP and move you up through the belts. A daily streak shows how regularly you practise." },
      { title: "Revision", text: "Accepted solutions are saved, so you can go back to a problem or attempt it again." },
      { title: "Views for mentors and campuses", text: "Mentors follow their students’ submissions. Campus managers get analytics and leaderboards." },
    ],
    useCases: [
      { title: "Students", text: "Learn a topic, practise it straight away and see where you stand." },
      { title: "Mentors", text: "Notice early who is stuck and needs help." },
      { title: "Campus managers", text: "Follow how a whole campus is progressing." },
    ],
    coverImage: { image: "sinclearn-about", alt: "The SINCLearn introduction page, headed “Learn programming by writing code”, with a list of course topics" },
    screenshots: undefined, // TODO(SINC): supply current screenshots of a lesson, the code editor and the progress page, without real students' data
    tone: "red",
    seoTitle: "SINCLearn | Learning Platform by SINC",
    seoDescription: "SINCLearn is the official coding practice platform by SINC. Read lessons, write Python, Java, C++ or Node.js in the browser and test your code.",
    lastUpdated: "2027-01-01",
  },
];

export const PRODUCTS_PATH = "/product";
export const productPath = (p: Product) => `${PRODUCTS_PATH}/${p.slug}`;
export const productImage = (file: string) => `/images/products/${file}`;
