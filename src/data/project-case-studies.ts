export type CaseStudyImage = {
  src: string
  alt: string
  caption: string
  width: number
  height: number
}

export type CaseStudySection = {
  title: string
  paragraphs?: string[]
  bullets?: string[]
  images?: CaseStudyImage[]
}

export type ProjectCaseStudy = {
  team: string
  contribution: string
  heroImage: CaseStudyImage
  sections: CaseStudySection[]
}

export const projectCaseStudies: Record<
  "adybuddy" | "valit" | "digital-license",
  ProjectCaseStudy
> = {
  adybuddy: {
    team: "Seven students across research, UX, frontend and backend",
    contribution:
      "Backend development: REST API, authentication, weekly challenges, progress and team features",
    heroImage: {
      src: "/projects/adybuddy/designs.png",
      alt: "A collection of AdyBuddy mobile app screen designs",
      caption: "An overview of the iterated mobile interface designs.",
      width: 912,
      height: 1232,
    },
    sections: [
      {
        title: "The idea and the research",
        paragraphs: [
          "AdyBuddy was a mobile prototype exploring how children and young teenagers could build healthier nutrition and movement habits with the support of family and friends. The product idea centered on making small, sustainable changes together rather than treating health as an individual challenge.",
          "The team began by reviewing research on obesity prevention and behavior change, then mapped the target audience, needs and possible product directions. A market analysis helped distinguish the concept from apps focused on individual tracking: AdyBuddy put shared progress and encouragement at the center.",
          "The team also discussed the concept with a sports scientist and a psychologist to get additional perspectives on measuring progress, nutrition awareness and movement.",
        ],
        images: [
          {
            src: "/projects/adybuddy/research.png",
            alt: "Research findings and early AdyBuddy ideas collected on a board",
            caption: "Research findings and early product ideas.",
            width: 2052,
            height: 1574,
          },
          {
            src: "/projects/adybuddy/usm.png",
            alt: "AdyBuddy user story map",
            caption: "The user story map used to organize the product scope.",
            width: 2084,
            height: 1064,
          },
        ],
      },
      {
        title: "Concept and design",
        paragraphs: [
          "The concept phase established the target audience, the weekly challenge model and how individual goals could adapt to different starting habits. The team shaped an MVP and future releases with a user story map, then iterated on the challenge and progress concepts.",
          "Design work focused on making the app approachable to children while keeping information clear for adults. The team explored alternatives, reviewed them together and refined the screens before implementation.",
        ],
      },
      {
        title: "Building the prototype",
        paragraphs: [
          "The team worked in weekly Scrum sprints, tracked individual work on a shared Kanban board and paired up when a problem needed closer collaboration. Flutter was selected for the mobile client; the backend used Node.js, TypeScript, Express and MongoDB.",
          "I was part of the two-person backend team and implemented most of the backend. My work included the REST API, user authentication, weekly challenge management, progress calculations and team functionality. I used Joi to validate endpoint input and deployed the backend to a server provided by the project supervisor.",
        ],
        images: [
          {
            src: "/projects/adybuddy/kanban.png",
            alt: "AdyBuddy team Kanban board",
            caption:
              "The project Kanban board used to coordinate implementation.",
            width: 3402,
            height: 1736,
          },
          {
            src: "/projects/adybuddy/logos.png",
            alt: "Logos of technologies used to build AdyBuddy",
            caption: "Tools and technologies used across the prototype.",
            width: 1028,
            height: 357,
          },
        ],
      },
      {
        title: "Product concepts",
        paragraphs: [
          "The prototype connected three themes: movement, nutrition and learning. Initial questions helped estimate a user’s health awareness and establish a starting point for weekly goals. Progress was split into manageable daily actions, while quizzes and team challenges added learning and shared motivation.",
        ],
        images: [
          {
            src: "/projects/adybuddy/analysis.gif",
            alt: "Animated walkthrough of the initial AdyBuddy habit analysis",
            caption:
              "The initial analysis flow for understanding a user’s habits.",
            width: 282,
            height: 543,
          },
          {
            src: "/projects/adybuddy/home.png",
            alt: "AdyBuddy home screen showing daily goals",
            caption: "Daily goals presented on the home screen.",
            width: 250,
            height: 563,
          },
          {
            src: "/projects/adybuddy/movement.gif",
            alt: "Animated AdyBuddy movement goal and step progress screens",
            caption: "Movement goals and weekly step progress.",
            width: 300,
            height: 566,
          },
          {
            src: "/projects/adybuddy/nutrition.gif",
            alt: "Animated AdyBuddy nutrition goals and progress screens",
            caption: "Nutrition goals and daily progress.",
            width: 298,
            height: 573,
          },
          {
            src: "/projects/adybuddy/quiz.gif",
            alt: "Animated AdyBuddy nutrition quiz screens",
            caption: "Short quizzes to introduce nutrition topics.",
            width: 300,
            height: 566,
          },
          {
            src: "/projects/adybuddy/team.png",
            alt: "AdyBuddy team screen showing shared progress",
            caption: "A shared view of a team’s progress.",
            width: 250,
            height: 541,
          },
          {
            src: "/projects/adybuddy/badges.png",
            alt: "AdyBuddy badges screen",
            caption: "Badges as recognition for completed goals.",
            width: 250,
            height: 541,
          },
          {
            src: "/projects/adybuddy/buddy.png",
            alt: "AdyBuddy buddy selection screen",
            caption: "A choice of friendly companions in the app.",
            width: 250,
            height: 541,
          },
        ],
      },
      {
        title: "Challenges and decisions",
        paragraphs: [
          "The project started without a detailed feature specification, so the first weeks were spent building a shared understanding of the problem and testing possible directions. That made prioritization important: the team had to balance a substantial concept with the time available for implementation.",
          "The progress model required careful consideration of missed or exceeded goals and negative progress. The intent was to reflect behavior honestly without framing setbacks as punishment, particularly for younger users. Coordinating decisions across a seven-person team also made regular communication and shared planning essential.",
        ],
      },
      {
        title: "Ideas beyond the prototype",
        paragraphs: [
          "The concept left room for further releases beyond the semester prototype. These ideas included broader educational content, more movement challenges tailored to a user’s level, motivational messages between teammates, and parent-managed profiles for children who do not have their own smartphone.",
        ],
      },
    ],
  },
  valit: {
    team: "Eight students: five frontend developers and three backend developers",
    contribution:
      "Frontend development across lecturer dashboards, live feedback and student evaluation flows",
    heroImage: {
      src: "/projects/valit/valit-header.png",
      alt: "Valit feedback platform dashboard and interface preview",
      caption: "A preview of the Valit evaluation platform.",
      width: 1920,
      height: 1214,
    },
    sections: [
      {
        title: "The idea and requirements",
        paragraphs: [
          "Valit was a semester-long prototype for collecting feedback from students during or shortly after class, alongside recurring and end-of-semester evaluations. The goal was to give lecturers useful insights while giving students more timely ways to share their learning experience.",
          "The team gathered and prioritized requirements for both audiences, including interviews with lecturers to understand existing evaluation methods and communication needs. Must-have, should-have and nice-to-have features helped define the MVP and keep the experience focused.",
          "The concept also covered the structure of short and semester questionnaires, the information lecturers needed from results, and how live feedback could fit into a lesson without distracting from teaching.",
        ],
        images: [
          {
            src: "/projects/valit/concept.png",
            alt: "Valit requirements and concept notes arranged in a planning board",
            caption:
              "An excerpt from the team’s concept and requirements work.",
            width: 1781,
            height: 692,
          },
        ],
      },
      {
        title: "Design and implementation process",
        paragraphs: [
          "The team created a style guide and iterated on wireframes and interface designs for both user groups. Student experiences were designed mobile-first, while the lecturer interface was optimized for desktop use.",
          "Implementation was organized into weekly sprints, with work tracked in GitLab. The team chose Vue.js for the frontend and Spring Boot for the backend, then coordinated work through regular discussions and remote collaboration.",
        ],
        images: [
          {
            src: "/projects/valit/kanban-board.png",
            alt: "Valit project Kanban board",
            caption: "The Kanban board used to track sprint work.",
            width: 1920,
            height: 975,
          },
        ],
      },
      {
        title: "My contribution",
        paragraphs: [
          "I worked in the five-person frontend team and implemented features for lecturers and students. For lecturers, I built the sign-in view, dashboard, course list, course evaluation details and a live-feedback view that received student votes through WebSockets.",
          "For students, I implemented the sign-in flow, live-session participation and voting, and the evaluation area for course feedback. I also helped deploy the frontend and worked with a teammate on code reviews and pair-programming sessions.",
        ],
      },
      {
        title: "The prototype in use",
        paragraphs: [
          "The lecturer experience combined course information, evaluation summaries and live feedback. Students could join a live session using a QR code or short code, submit quick feedback during class and complete evaluation questionnaires afterward.",
        ],
        images: [
          {
            src: "/projects/valit/dashboard-overview.png",
            alt: "Valit lecturer dashboard with course statistics and recent courses",
            caption: "The lecturer dashboard and course overview.",
            width: 1440,
            height: 900,
          },
          {
            src: "/projects/valit/course-overview.png",
            alt: "Valit lecturer course list",
            caption: "Course list and course-level information.",
            width: 1440,
            height: 900,
          },
          {
            src: "/projects/valit/course-detail.png",
            alt: "Valit course details with evaluation results",
            caption: "Course details and evaluation summaries.",
            width: 1440,
            height: 900,
          },
          {
            src: "/projects/valit/evaluations.png",
            alt: "Valit evaluation responses presented in summary charts",
            caption: "A summary view of evaluation responses.",
            width: 3006,
            height: 1771,
          },
          {
            src: "/projects/valit/live-feedback-lecturer.png",
            alt: "Valit lecturer live feedback view",
            caption: "Live feedback and votes from the lecturer’s perspective.",
            width: 1440,
            height: 900,
          },
          {
            src: "/projects/valit/login-and-live-feedback-student.png",
            alt: "Valit student sign-in and live feedback screens",
            caption: "Student access and live feedback screens.",
            width: 2879,
            height: 1769,
          },
          {
            src: "/projects/valit/evaluation-student.png",
            alt: "Valit student course evaluation questionnaire",
            caption: "The student evaluation questionnaire.",
            width: 2879,
            height: 1769,
          },
        ],
      },
      {
        title: "Technology",
        paragraphs: [
          "The frontend used Vue.js, Quasar, TypeScript, Pinia, i18n and ApexCharts.js. The backend team used Spring Boot and PostgreSQL. Miro and Figma supported early planning and interface design, while GitLab was used to manage the code and sprint tasks.",
        ],
        images: [
          {
            src: "/projects/valit/tech-stack.png",
            alt: "Technology logos used in the Valit project",
            caption: "The tools and technologies used across the project.",
            width: 1500,
            height: 651,
          },
        ],
      },
      {
        title: "Challenges and decisions",
        paragraphs: [
          "One design challenge was making it easy for students to participate without creating unnecessary barriers. The team explored access through a session-specific QR code or short code rather than a persistent student account; the code was intended to remain active during the lesson and for a limited time afterward.",
          "The live-feedback experience also needed to be visible without interrupting the lecturer. The team considered how to summarize incoming results and explored a separate picture-in-picture view as a less intrusive way to keep feedback available.",
          "On the system side, the team worked through entity relationships and API boundaries. Data Transfer Objects were used instead of passing database entities directly, while the backend used JWT-based authentication and Spring Security to control access.",
        ],
      },
      {
        title: "Ideas beyond the prototype",
        paragraphs: [
          "Further concepts included a questionnaire editor for lecturers, more flexible evaluation schedules, interactive live questions with voting, incentives for student participation, a profanity filter for free-text feedback and clustering to help lecturers find recurring topics in written responses.",
        ],
      },
    ],
  },
  "digital-license": {
    team: "Seven students: four frontend and three backend team members",
    contribution: "Backend team member",
    heroImage: {
      src: "/projects/digital-license/concept.svg",
      alt: "Conceptual diagram connecting a license holder, a digital license and a verifier",
      caption: "A conceptual illustration of the proposed verification flow, not a product screenshot.",
      width: 1440,
      height: 720,
    },
    sections: [
      {
        title: "The idea",
        paragraphs: [
          "Digital License was a university project developed in cooperation with BearingPoint. The concept explored how a mobile application could bring different types of licenses, including driving, boating and pilot licenses, into one place.",
          "The proposed experience would let a license holder view their documents and present a QR code to a verifier. The concept also envisioned regularly synchronizing local license data with centrally maintained records.",
        ],
      },
      {
        title: "Designing the flow",
        paragraphs: [
          "The team documented use cases for license holders and verifiers, from signing in and browsing licenses to viewing details and scanning a QR code. The concept included a connection to an authority-managed database to check license information and validity.",
          "Other proposed features included notifications for changes such as an upcoming expiration, account settings and a support area. These describe the project concept rather than a verified list of completed features.",
          "The original concept document also included mockups of the proposed mobile screens.",
        ],
        images: [
          {
            src: "/projects/digital-license/access-and-overview.png",
            alt: "Mockups of the sign-in screen and license overview",
            caption: "Concept mockups for sign-in and the license overview.",
            width: 552,
            height: 564,
          },
          {
            src: "/projects/digital-license/license-details.png",
            alt: "Mockups of a license, its QR code and front and back details",
            caption: "A license detail view with a QR code and document details.",
            width: 846,
            height: 564,
          },
          {
            src: "/projects/digital-license/verification.png",
            alt: "Mockups of a QR scanner and valid and invalid license results",
            caption: "The proposed verification flow and its possible results.",
            width: 840,
            height: 562,
          },
          {
            src: "/projects/digital-license/settings-and-support.png",
            alt: "Mockups of account settings, frequently asked questions and a contact form",
            caption: "Concepts for settings, help and support.",
            width: 846,
            height: 566,
          },
        ],
      },
      {
        title: "Team and technology",
        paragraphs: [
          "I was part of the three-person backend team within a group of seven students from HTW Berlin. The team combined weekly sprint planning and retrospectives with weekly meetings with BearingPoint, using Trello to organize work and Slack for communication.",
          "The proposed client-server stack used React Native for the mobile frontend, Node.js for the backend, MySQL for relational data and Amazon S3 for storage. The concept also outlined plans for frontend unit tests and automated API tests.",
        ],
      },
      {
        title: "Learning through the challenge",
        paragraphs: [
          "This was my first larger university project during my bachelor’s degree. We were still learning to code, so developing a working prototype while also creating a concept and documentation was a significant challenge.",
          "The mobile app brought another learning curve: the team had to figure out how to build it and make it work across multiple test devices. The project pushed us to learn new skills while applying them to a shared goal.",
        ],
      },
      {
        title: "Beyond the project",
        paragraphs: [
          "After the project, BearingPoint asked me to join them as a working student.",
        ],
      },
    ],
  },
}
