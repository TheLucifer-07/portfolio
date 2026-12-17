import {
  siCss, siExpress, siGit, siGithub, siGooglegemini, siHtml5, siJavascript, siJsonwebtokens,
  siMongodb, siNodedotjs, siPostgresql, siPython, siReact, siReactrouter, siSpringboot,
  siSupabase, siTailwindcss, siVercel, siVite,
} from "simple-icons";

// `icon` is a simple-icons object. Entries without one render a text mark: Java, SQL, REST and
// VS Code have no logo in the icon set and I did not invent any.
export const tech = {
  java: { name: "Java", mark: "Java" },
  javascript: { name: "JavaScript", icon: siJavascript },
  python: { name: "Python", icon: siPython },
  sql: { name: "SQL", mark: "SQL" },
  html: { name: "HTML5", icon: siHtml5 },
  css: { name: "CSS3", icon: siCss },
  react: { name: "React", icon: siReact },
  router: { name: "React Router", icon: siReactrouter },
  tailwind: { name: "Tailwind CSS", icon: siTailwindcss },
  vite: { name: "Vite", icon: siVite },
  node: { name: "Node.js", icon: siNodedotjs },
  express: { name: "Express", icon: siExpress },
  spring: { name: "Spring Boot", icon: siSpringboot, learning: true },
  rest: { name: "REST APIs", mark: "REST" },
  jwt: { name: "JWT auth", icon: siJsonwebtokens },
  mongodb: { name: "MongoDB", icon: siMongodb },
  postgres: { name: "PostgreSQL", icon: siPostgresql, learning: true },
  supabase: { name: "Supabase", icon: siSupabase },
  gemini: { name: "Google Gemini API", icon: siGooglegemini },
  git: { name: "Git", icon: siGit },
  github: { name: "GitHub", icon: siGithub },
  vscode: { name: "VS Code", mark: "VS Code" },
  vercel: { name: "Vercel", icon: siVercel },
};

// Source of truth is the résumé. "learning" marks areas I am still building depth in.
export const skillGroups = [
  { title: "Programming languages", items: ["java", "javascript", "python", "sql", "html", "css"] },
  { title: "Frontend development", items: ["react", "router", "tailwind", "vite"] },
  { title: "Backend development", items: ["node", "express", "rest", "jwt", "spring"] },
  { title: "Databases", items: ["mongodb", "postgres", "supabase"], note: "MongoDB in my solo projects. PostgreSQL through Supabase on the team project." },
  { title: "Developer tools", items: ["git", "github", "vscode", "vercel"] },
  { title: "Core computer science", text: ["Data structures and algorithms", "Database management systems", "Operating systems", "Object-oriented programming", "Software engineering"], note: "From my coursework and competitive-programming practice." },
  { title: "AI and machine learning", items: ["gemini"], note: "LLM-powered product features through the Gemini API: task-specific prompts, model fallback and structured insights. I have not trained or evaluated models." },
];
