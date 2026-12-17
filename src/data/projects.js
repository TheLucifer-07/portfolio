// Replace screenshots by overwriting the files in public/assets/projects/ (same names).
// Facts come from the repositories (declared dependencies and source), the résumé, and what you told me.
export const projects = [
  {
    id: "edunexes", name: "EduNexes", kind: "Independent project",
    context: "Built independently for a HackerRank hackathon at MVGR, Vizianagaram, with AI coding assistance",
    summary: "An AI study assistant: doubt-solving chat, notes generation, résumé analysis and task tracking in one interface.",
    problem: "Asking doubts, making notes, getting résumé feedback and tracking tasks usually means four different tools.",
    motivation: "A hackathon brief on student productivity. Instead of four demos, one login and one interface.",
    approach: "A React client talks to an Express API backed by MongoDB. Gemini powers the chat, notes and résumé feedback.",
    contribution: "I wrote the application end to end, using AI coding tools for help. Teammates on the hackathon team did not write code for it.",
    stack: ["React", "Node.js", "Express", "MongoDB", "JWT", "Gemini API"],
    architecture: {
      layers: [
        { label: "Client", nodes: [{ name: "React + Vite", detail: "Chat, Notes, Résumé and Tasks pages" }, { name: "PDF reader", detail: "Résumé read as Base64 in the browser" }] },
        { label: "Server", nodes: [{ name: "Express API", detail: "/api/chat, /api/notes, /api/resume" }, { name: "Auth and task routes", detail: "JWT-protected, one user's data only" }, { name: "generateWithGemini()", detail: "Shared helper, model fallback list" }] },
        { label: "Data", nodes: [{ name: "MongoDB", detail: "Users and tasks: status, due date, priority, streak" }] },
        { label: "External", nodes: [{ name: "Gemini API", detail: "Text and PDF input" }] },
      ],
      flows: [
        "Chat and notes: the client posts a topic, the server wraps it in a task-specific prompt and calls the shared Gemini helper.",
        "If a model request fails, the helper tries the next model in its list before returning an error.",
        "Résumé analysis is a separate flow: the browser sends the PDF as Base64 with the chosen role, and the server passes it to Gemini as PDF data.",
        "Tasks go through JWT-protected routes into MongoDB, with a completion streak updated on completion.",
      ],
    },
    decisions: [
      "Chat and notes share one Gemini helper. Each feature passes its own prompt, and a failed request falls back to the next model in a list.",
      "Résumé analysis is a separate flow: the browser reads the PDF as Base64, sends it with the chosen role, and the backend hands it to Gemini as PDF data.",
      "Tasks live in MongoDB behind JWT-protected routes, with status, due date, priority and a completion streak.",
    ],
    next: "Add automated tests, restrict CORS and add rate limiting, and split the single large server file into routes.",
    images: [
      { src: "/assets/projects/edunexes-1.webp", alt: "EduNexes home page with AI Chat, Notes Generator and Resume Analyzer cards" },
      { src: "/assets/projects/edunexes-2.webp", alt: "EduNexes signed-in dashboard with progress tracker and task manager" },
    ],
    links: { live: "https://edu-nexes.vercel.app/", source: "https://github.com/TheLucifer-07/EduNexes" },
  },
  {
    id: "tracer", name: "TRACER", kind: "Independent project", context: "Personal project built for exploration",
    summary: "A behavior log that compares planned and actual time, then asks Gemini to read the pattern.",
    problem: "A to-do list records what you meant to do, not what happened. TRACER keeps the outcome and the reason a task failed.",
    motivation: "I wanted to see my own patterns, not just tick boxes: where plans and reality diverge, and why.",
    approach: "Each action is logged with planned and actual time, a status and a reason. Metrics are calculated from the stored logs before any AI is involved.",
    contribution: "Built independently, using AI coding tools for help.",
    stack: ["React", "Node.js", "Express", "MongoDB", "Mongoose", "JWT", "Gemini API"],
    architecture: {
      layers: [
        { label: "Client", nodes: [{ name: "React + Vite", detail: "Logging, history and insights views" }] },
        { label: "Server", nodes: [{ name: "Routes → controllers", detail: "User-scoped CRUD with JWT" }, { name: "Analysis service", detail: "Completion and failure metrics" }, { name: "Insight engine", detail: "Gemini first, local fallback second" }] },
        { label: "Data", nodes: [{ name: "MongoDB via Mongoose", detail: "Logs: planned time, actual time, status, reason" }] },
        { label: "External", nodes: [{ name: "Gemini API", detail: "Structured insights from computed metrics" }] },
      ],
      flows: [
        "A log is created with planned time, then updated with actual time, a status (pending, completed or failed) and a reason.",
        "The analysis service computes completion and failure metrics from the stored logs.",
        "Those numbers are sent to Gemini, which returns structured insights. Gemini only interprets numbers that already exist.",
        "If the API key is missing or the request fails, a local fallback generates the guidance instead.",
      ],
    },
    decisions: [
      "The metrics are computed in code first. Gemini only interprets numbers that already exist.",
      "A local fallback produces guidance when the API key is missing or the Gemini request fails, so the insights view never breaks.",
      "Routes, controllers, services and middleware are separate, and every record is scoped to its user by JWT.",
    ],
    next: "Add automated tests and a demo account so the live site is easier to explore.",
    images: [
      { src: "/assets/projects/tracer-1.webp", alt: "TRACER landing page: you become what your behavior repeats" },
      { src: "/assets/projects/tracer-2.webp", alt: "TRACER feature section: behavior-based intelligence, clarity over motivation, future trajectory" },
    ],
    links: { live: "https://tracer-07.vercel.app/", source: "https://github.com/TheLucifer-07/Tracer" },
  },
  {
    id: "relay", name: "Relay", kind: "Hackathon prototype", context: "Built at the WoW hackathon at GITAM, Visakhapatnam",
    summary: "A community platform for listing and exchanging unused resources such as books, tools, coupons and gift cards.",
    problem: "Useful things sit unused while someone nearby needs them.",
    motivation: "A hackathon prompt on resource sharing: make listing something take seconds, and finding a match feel local.",
    approach: "A React client with an Express and MongoDB backend. Gemini analyses a listing from its text and photo to fill in details.",
    contribution: "Built with AI-assisted tools. My detailed contribution is still being documented.",
    stack: ["React", "Node.js", "Express", "MongoDB", "Socket.IO", "Gemini API"],
    architecture: {
      layers: [
        { label: "Client", nodes: [{ name: "React + Vite", detail: "Listings, offers, chat" }, { name: "MapLibre", detail: "Map view of nearby listings" }, { name: "Socket.IO client", detail: "Real-time messages" }] },
        { label: "Server", nodes: [{ name: "Express controllers", detail: "Listings, exchanges, auctions, reviews, profiles" }, { name: "AI service", detail: "Listing analysis from text and photo" }, { name: "Socket.IO server", detail: "Chat and presence" }] },
        { label: "Data", nodes: [{ name: "MongoDB", detail: "Users, listings, exchange sessions, messages, auctions, reviews" }, { name: "Cloudinary", detail: "Listing images" }] },
        { label: "External", nodes: [{ name: "Gemini API", detail: "Multimodal listing analysis" }] },
      ],
      flows: [
        "A user photographs a resource and Gemini drafts the listing details.",
        "Listings appear in the marketplace and on a map.",
        "Interested users open an exchange session with real-time chat.",
        "Auctions, reviews and trust scores exist in the code. They have not all been tested end to end.",
      ],
    },
    decisions: [
      "The code includes AI listing analysis, a map view, exchange sessions with real-time chat, auctions and trust scores.",
      "This is a prototype. Not every documented feature has been tested end to end, so treat the live demo as a working draft.",
    ],
    next: "Test each workflow end to end, correct the README, and add screenshots of the verified flows.",
    images: [
      { src: "/assets/projects/relay-1.webp", alt: "Relay landing page: nothing wasted, everything shared" },
      { src: "/assets/projects/relay-2.webp", alt: "Relay how it works: list a resource, find a match, complete the relay" },
    ],
    links: { live: "https://relay-community-one.vercel.app/", source: "https://github.com/TheLucifer-07/Relay" },
  },
  {
    id: "hailey", name: "Hailey", kind: "Team project", context: "Built by a team of five at the online Metropolis hackathon",
    summary: "A cultural discovery platform for exploring traditions, festivals and communities.",
    problem: "Cultural stories, festivals and communities are scattered across the web.",
    motivation: "A hackathon brief on community and culture, built by a team of five in a shared repository.",
    approach: "A React client on Supabase and PostgreSQL, worked on through branches and pull requests.",
    contribution: "As part of the team I worked on frontend UI and page design, authentication and user-profile flows, server functions, Supabase/PostgreSQL integration, and testing and bug fixing.",
    stack: ["React", "Supabase", "PostgreSQL"],
    architecture: {
      layers: [
        { label: "Client", nodes: [{ name: "React + Vite", detail: "Pages, feeds, profiles" }] },
        { label: "Backend", nodes: [{ name: "Supabase", detail: "Auth, server functions, access policies" }] },
        { label: "Data", nodes: [{ name: "PostgreSQL", detail: "The team's relational schema" }] },
        { label: "Delivery", nodes: [{ name: "Vercel", detail: "Deployed by a teammate" }] },
      ],
      flows: [
        "The client signs users in through Supabase authentication.",
        "Pages read and write the team's PostgreSQL data through Supabase.",
        "Work was merged through pull requests into the team repository.",
      ],
    },
    decisions: [
      "This is a team product. The live deployment belongs to a teammate, and I am one of five contributors.",
      "The team repository holds the full history, and my fork is linked from my résumé.",
    ],
    next: "Document my individual pull requests in more detail.",
    images: [
      { src: "/assets/projects/hailey-1.webp", alt: "Hailey home page: cultures connect us" },
      { src: "/assets/projects/hailey-2.webp", alt: "Hailey explore feed with live cultural dispatches" },
    ],
    links: { live: "https://hailey-delta.vercel.app/", source: "https://github.com/TheLucifer-07/Hailey", team: "https://github.com/jeevansurya560-arch/Hailey" },
  },
];
