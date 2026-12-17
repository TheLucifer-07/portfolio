// Technology to project mapping, from each repository's declared dependencies and the live-demo hosts.
// status: "built" (used in a project), "practiced" (real use, no project), "learning" (on my résumé, still building depth).
export const mapProjects = [
  { id: "edunexes", label: "EduNexes" }, { id: "tracer", label: "TRACER" }, { id: "relay", label: "Relay" },
  { id: "hailey", label: "Hailey" }, { id: "portfolio", label: "This site" },
];
const ALL = ["edunexes", "tracer", "relay", "hailey", "portfolio"];
const SOLO = ["edunexes", "tracer", "relay"];

export const skillMap = [
  { id: "react", status: "built", projects: ALL, note: "The interface layer of all four projects and this site." },
  { id: "javascript", status: "built", projects: ALL, note: "The language of every project's client and server code." },
  { id: "tailwind", status: "built", projects: ALL, note: "Styling in all four projects and this site." },
  { id: "vite", status: "built", projects: ALL, note: "Build tooling for every front end." },
  { id: "router", status: "built", projects: ["edunexes", "tracer", "relay", "hailey"], note: "Client-side routing in all four projects." },
  { id: "node", status: "built", projects: SOLO, note: "Runtime for the Express servers." },
  { id: "express", status: "built", projects: SOLO, note: "REST APIs: auth, tasks, logs, listings, exchanges." },
  { id: "jwt", status: "built", projects: SOLO, note: "Auth tokens that scope each record to its owner." },
  { id: "mongodb", status: "built", projects: SOLO, note: "Documents for users, tasks, logs, listings and chats, through Mongoose." },
  { id: "gemini", status: "built", projects: SOLO, note: "LLM features: chat and notes, résumé feedback, insights, listing analysis. API integration, not model training." },
  { id: "supabase", status: "built", projects: ["hailey"], note: "Auth and data layer on the team project." },
  { id: "postgres", status: "built", projects: ["hailey"], note: "Through Supabase on the team project. Schema design is what I am studying next.", learning: true },
  { id: "git", status: "built", projects: ALL, note: "Every project lives in a GitHub repository." },
  { id: "github", status: "built", projects: ALL, note: "Source hosting and pull-request workflow on the team project." },
  { id: "vercel", status: "built", projects: ALL, note: "All four live demos and this site are on Vercel." },
  { id: "html", status: "built", projects: ALL, note: "Markup for every interface." },
  { id: "css", status: "built", projects: ALL, note: "Layout, theming and motion, including this site's container-query device." },
  { id: "java", status: "practiced", projects: [], note: "NPTEL Programming in Java (Elite, 76%) and 129 LeetCode solutions written in Java. No Java project yet." },
  { id: "python", status: "learning", projects: [], note: "On my résumé. No project yet." },
  { id: "sql", status: "learning", projects: [], note: "Core queries, joins and keys studied. Applied through PostgreSQL on Hailey." },
  { id: "spring", status: "learning", projects: [], note: "What I am learning next for the backend. No project yet." },
];
export const statusLabels = { built: "Built with it", practiced: "Practised", learning: "Learning" };
