export type ProjectType = "Personal project" | "University team project"

export type Project = {
  slug: string
  title: string
  description: string
  summary: string
  logo: string
  logoAlt: string
  logoWidth: number
  logoHeight: number
  logoClassName: string
  technologies: string[]
  repositoryUrl?: string
  liveUrl?: string
  documentationUrl?: string
  caseStudyUrl?: string
  period?: string
  projectType?: ProjectType
  features: string[]
  development: string[]
}

export const projects: Project[] = [
  {
    slug: "wordle",
    title: "Wordle",
    description: "A German-language version of Wordle",
    summary:
      "Guess a five-letter word in six attempts, using the feedback from each guess to narrow down the answer.",
    logo: "/projects/wordle-logo-small.png",
    logoAlt: "Wordle logo with a grid of colored tiles",
    logoWidth: 340,
    logoHeight: 340,
    logoClassName: "h-14 w-14 shrink-0 rounded-xl bg-[#202c29] p-2 object-contain",
    technologies: ["React", "TypeScript", "RxJS", "Testing Library React"],
    projectType: "Personal project",
    repositoryUrl: "https://github.com/darwinbecker/wordle",
    liveUrl: "https://darwinbecker.github.io/wordle/",
    documentationUrl: "/projects/wordle-project-documentation-de.pdf",
    features: [
      "Guess a five-letter word in six attempts",
      "Use a physical or on-screen keyboard",
      "Color-coded feedback and word definitions",
    ],
    development: [
      "Built a component-based interface with React and TypeScript.",
      "Used RxJS Observables to handle event-driven interactions and manage asynchronous event streams.",
      "Built and cleaned a German word database, filtering entries and normalizing special characters.",
      "Added unit and component tests with React Testing Library to verify word-matching logic, letter feedback and grid component rendering.",
    ],
  },
  {
    slug: "blackjack",
    title: "Blackjack",
    description: "A browser-based Blackjack game",
    summary:
      "Play against the dealer with the two basic actions, Hit and Stand. The project uses custom playing cards and Pinia for centralized game state.",
    logo: "/projects/blackjack-logo.png",
    logoAlt: "Blackjack logo with playing cards and a 21 chip",
    logoWidth: 281,
    logoHeight: 285,
    logoClassName: "h-14 w-14 shrink-0 rounded-xl bg-[#202c29] p-2 object-contain",
    technologies: ["Vue 3", "TypeScript", "Pinia", "Jest", "Vite"],
    projectType: "Personal project",
    repositoryUrl: "https://github.com/darwinbecker/blackjack",
    liveUrl: "https://darwinbecker.github.io/blackjack/",
    features: [
      "Play against the dealer with Hit and Stand actions",
      "Custom-designed playing cards",
      "Centralized game state with Pinia",
    ],
    development: [
      "Built a component-based interface with Vue 3 and TypeScript.",
      "Designed custom playing cards for the game.",
      "Centralized reactive game state using Pinia.",
      "Applied functional programming principles to keep game logic modular and predictable.",
      "Implemented unit tests with Jest for hand calculations, Ace valuation and bust detection, including edge cases.",
    ],
  },
  {
    slug: "adybuddy",
    title: "AdyBuddy",
    description: "A team-built mobile prototype for healthier habits",
    summary:
      "A semester-long university project exploring how children and their families could build healthier nutrition and movement habits through shared weekly challenges.",
    logo: "/projects/adybuddy/logo.png",
    logoAlt: "AdyBuddy fox mascot logo",
    logoWidth: 256,
    logoHeight: 256,
    logoClassName: "h-14 w-14 shrink-0 rounded-xl object-contain",
    technologies: [
      "Flutter",
      "Dart",
      "Node.js",
      "TypeScript",
      "Express",
      "MongoDB",
      "Docker",
    ],
    caseStudyUrl: "/projects/adybuddy/",
    period: "Apr–Aug 2022 · Summer semester 2022",
    projectType: "University team project",
    features: [
      "Weekly goals for nutrition, movement and learning",
      "Progress designed around each user’s starting habits",
      "Shared challenges for children, family and friends",
    ],
    development: [
      "Worked in a seven-student team across research, UX, frontend and backend.",
      "Built most of the backend with Node.js, TypeScript, Express and MongoDB.",
      "Implemented authentication, weekly challenges, progress calculations and team functionality in a REST API.",
      "Validated API endpoints and deployed the backend to a server provided by the project supervisor.",
    ],
  },
  {
    slug: "valit",
    title: "Valit",
    description: "A feedback platform for students and lecturers",
    summary:
      "A semester-long team prototype connecting in-class live feedback with recurring and end-of-semester course evaluations.",
    logo: "/projects/valit/valit-logo-small.svg",
    logoAlt: "Valit logo",
    logoWidth: 200,
    logoHeight: 200,
    logoClassName: "h-14 w-14 shrink-0 rounded-xl bg-white p-2 object-contain",
    technologies: [
      "Vue.js",
      "Quasar",
      "TypeScript",
      "Pinia",
      "WebSockets",
      "Spring Boot",
      "PostgreSQL",
    ],
    caseStudyUrl: "/projects/valit/",
    period: "Oct 2022–Feb 2023 · Winter semester 2022/23",
    projectType: "University team project",
    features: [
      "Live feedback and voting during lectures",
      "Course and semester evaluation workflows",
      "Lecturer dashboards for feedback and course results",
    ],
    development: [
      "Worked in an eight-student team and contributed to requirements, research and design discussions.",
      "Implemented lecturer sign-in, dashboard, course views, evaluation details and live feedback screens.",
      "Built most of the student-facing login, live voting and evaluation questionnaire flows.",
      "Helped deploy the frontend and collaborated through code reviews and pair programming.",
    ],
  },
  {
    slug: "digital-license",
    title: "Digital License",
    description: "A digital license management prototype in cooperation with BearingPoint",
    summary:
      "A mobile app concept for bringing different licenses together and making them easier to present and verify.",
    logo: "/projects/digital-license/icon.svg",
    logoAlt: "Digital License illustration",
    logoWidth: 112,
    logoHeight: 112,
    logoClassName: "h-14 w-14 shrink-0 rounded-xl object-contain",
    technologies: ["React Native", "Node.js", "MySQL", "Amazon S3"],
    caseStudyUrl: "/projects/digital-license/",
    period: "Oct 2019–Feb 2020 · Winter semester 2019/20",
    projectType: "University team project",
    features: [
      "A single overview for driving, boating and pilot licenses",
      "License details and QR codes for verification",
      "A proposed connection to centrally managed license data",
    ],
    development: [
      "Worked as part of the three-person backend team in a seven-student project.",
      "Collaborated with BearingPoint through weekly client meetings.",
      "After the project, BearingPoint asked me to join them as a working student.",
    ],
  },
]

export function getProjectBySlug(slug: string): Project {
  const project = projects.find((item) => item.slug === slug)

  if (!project) {
    throw new Error(`Project "${slug}" is missing from the projects data.`)
  }

  return project
}
