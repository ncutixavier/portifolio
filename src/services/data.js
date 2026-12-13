const image = (name, extension = "png") => `${process.env.PUBLIC_URL || ""}/images/projects/${name}.${extension}`;

export const contactEmail = "ncuti60@gmail.com";
export const bookingUrl = "https://calendar.app.google/yzi33BthDGyyPPbr8";

export const data = {
  experience: [
    {
      id: "01", company: "Hova AI", web: "https://hova.ai",
      title: "Co-Founder & Software Developer", skills: ["Flutter", "Vue.js", "Tailwind CSS"],
      description: "Building practical software that helps businesses manage their operations and grow. Working across product ideas, web experiences, and mobile applications.",
    },
    {
      id: "02", company: "Codeland s.r.l", web: "https://codeland.it",
      title: "Freelance Frontend Developer", skills: ["JavaScript", "Vue.js", "Tailwind CSS"],
      description: "Turning client requirements into responsive, considered web experiences with a focus on clear interfaces and maintainable code.",
    },
    {
      id: "03", company: "Andela", web: "https://andela.com",
      title: "Technical Team Lead", skills: ["Leadership", "Code review", "React", "Node.js"],
      description: "Helping the next generation of developers build their skills through technical guidance, collaboration, and thoughtful code reviews.",
    },
    {
      id: "04", company: "Bongalo", web: "https://bongalo.com", period: "2022 — 2023",
      title: "Frontend & Mobile Developer", skills: ["Nuxt.js", "Vue.js", "Flutter"],
      description: "Developed web and mobile applications, along with internal tools, for a platform connecting travelers with places to stay across Africa.",
    },
    {
      id: "05", company: "Hepta Analytics", web: "https://heptanalytics.com", period: "2021 — 2022",
      title: "Frontend Developer", skills: ["JavaScript", "Vue.js", "Vuetify"],
      description: "Built internal tools and an e-commerce experience, bringing business workflows and conversational shopping interfaces to the web.",
    },
  ],
  projects: [
    {
      id: "donzela", title: "Donzela", category: "Mobile", label: "CYCLE TRACKING & WELLNESS",
      skills: ["Flutter", "Dart", "PWA"], link: "https://donzela.web.app/", image: image("donzela", "jpg"),
      description: "A cycle companion for Android and the web, with cycle tracking, wellbeing check-ins, and resources to help users understand their body.",
    },
    {
      id: "hovastore", title: "HovaStore", category: "Mobile", label: "BUSINESS MANAGEMENT",
      skills: ["Flutter", "Dart"], link: "https://hova.ai/", image: image("hovastore"),
      description: "A simpler way for small businesses to manage transactions, track inventory, and keep their day-to-day operations moving.",
    },
    {
      id: "bongalo", title: "Bongalo App", category: "Mobile", label: "TRAVEL & HOSPITALITY",
      skills: ["Flutter", "Dart"], link: "https://bongalo.com/", image: image("bongalo"),
      description: "Helping travelers find a place to feel at home. A mobile booking experience for stays and destinations across Africa.",
    },
    {
      id: "keza", title: "Keza Shop", category: "Web", label: "E-COMMERCE",
      skills: ["Vue.js", "Vuetify", "Vuex"], link: "http://shop.keza.ai/", image: image("keza"),
      description: "An online shopping experience with an integrated chatbot, making it easier to discover products and get help along the way.",
    },
    {
      id: "leave", title: "Leave Management", category: "Web", label: "WORKPLACE TOOLS",
      skills: ["React", "Redux", "Node.js"], link: "https://nx-leave-app.netlify.app/", image: image("leave"),
      description: "Less paperwork, more clarity. A web application for managing employee leave requests and keeping teams in sync.",
    },
    {
      id: "merchandise", title: "Merchandise Online", category: "Web", label: "OPERATIONS PLATFORM",
      skills: ["React", "MUI", "Node.js"], link: "https://nx-merchandise.netlify.app/", image: image("merchandise"),
      description: "Bringing orders, samples, and production into one place so factory teams can follow their work in real time.",
    },
    {
      id: "expresso", title: "Expresso API", category: "Backend", label: "BACKEND DEVELOPMENT",
      skills: ["Node.js", "SQLite"], link: "https://expresso-backend.onrender.com/api-docs/", image: image("expresso"),
      description: "The API behind a coffee shop's internal operations, with the routing and database logic to keep things running.",
    },
    {
      id: "amazon", title: "Amazon Clone", category: "Web", label: "INTERFACE EXPLORATION",
      skills: ["React", "JavaScript"], link: "https://amazonclon.netlify.app/", image: image("amazon"),
      description: "An exploration of familiar e-commerce patterns, recreating the Amazon landing page with reusable React components.",
    },
  ],
  socials: [
    { label: "GitHub", url: "https://github.com/ncutixavier" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/xavier-ncuti-979284197/" },
    { label: "X / Twitter", url: "https://x.com/ncutixavier" },
    { label: "Instagram", url: "https://www.instagram.com/ncutixavier/" },
  ],
};
