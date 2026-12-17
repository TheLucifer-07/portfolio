// Single source of truth for links and profile facts. Verified against the résumé PDF
// (embedded links) and your supplied profile URLs. Edit here, not in components.
export const site = {
  name: "Hema Chandu Animireddy",
  designation: "AI & Full Stack Developer",
  intro: "Building meaningful digital experiences through software engineering, thoughtful design, and applied artificial intelligence.",
  wordmark: "Chandu",
  role: "Full-Stack Developer",
  email: "hemachanduanimireddy@gmail.com",
  resume: "/Hema_Chandu_Resume.pdf",
  url: "https://portfolio-3005.vercel.app",
  links: {
    github: "https://github.com/TheLucifer-07",
    linkedin: "https://www.linkedin.com/in/hemachandu-animireddy/",
    codechef: "https://www.codechef.com/users/chandu30_05_06",
    codeforces: "https://codeforces.com/profile/chandu3005",
    leetcode: "https://leetcode.com/u/Chandu30_05_06/",
  },
  // The About portrait. Replace the file (same path) with your professionally regenerated portrait.
  portrait: {
    src: "/assets/profile/chandu.webp",
    alt: "Hema Chandu Animireddy smiling outdoors, with hills and a lake behind him",
    width: 1150,
    height: 1437,
  },
  // Credibility strip: only facts that can be checked against the résumé and the repositories.
  strip: [
    "B.Tech AI and Data Science, class of 2028",
    "4 projects built",
    "3 certifications",
    "Full Stack Development team lead, Matrix Club",
    "Open to internships",
  ],
  education: {
    school: "Vignan's Institute of Information Technology",
    degree: "B.Tech, Artificial Intelligence and Data Science",
    expected: "May 2028",
    cgpa: "8.66/10",
    coursework: [
      "Software Engineering",
      "Data Structures and Algorithms",
      "Database Management Systems",
      "Operating Systems",
      "Object-Oriented Programming",
    ],
  },
};

// Development journey. Dates are certificate dates and each repository's first-commit month.
export const journey = [
  { when: "Jul to Oct 2025", what: "NPTEL Programming in Java", note: "Elite, 76%" },
  { when: "Dec 2025", what: "JavaScript Essentials 2", note: "Cisco Networking Academy" },
  { when: "Apr 2026", what: "EduNexes", note: "First full-stack project, built for a hackathon" },
  { when: "May 2026", what: "TRACER", note: "Personal project: logs, metrics and AI insights" },
  { when: "Jul 2026", what: "Relay", note: "Hackathon prototype with maps and real-time chat" },
  { when: "Oct 2026", what: "Hailey", note: "First team-of-five product, with Supabase and PostgreSQL" },
];

// Public-profile numbers (legacy; the Problem Solving section reads problemSolving.js). `asOf` is the date they were read from the profile.
// CodeChef was read from the public profile page; Codeforces and LeetCode from
// your own screenshots. Update the numbers and the date together.
export const profiles = [
  {
    id: "codechef",
    name: "CodeChef",
    handle: "chandu30_05_06",
    href: site.links.codechef,
    stat: "2 stars · rating 1587",
    detail: "Peak rating 1601 · 38 rated contests",
    asOf: "22 Oct 2026",
  },
  {
    id: "codeforces",
    name: "Codeforces",
    handle: "chandu3005",
    href: site.links.codeforces,
    stat: "Pupil · rating 1286",
    detail: "Peak rating 1286",
    asOf: "22 Oct 2026",
  },
  {
    id: "leetcode",
    name: "LeetCode",
    handle: "Chandu30_05_06",
    href: site.links.leetcode,
    stat: "113 problems solved",
    detail: "63 easy · 40 medium · 10 hard",
    asOf: "22 Oct 2026",
  },
];

export const contest = {
  title: "College coding contest",
  result: "16th place among roughly 200 to 300 participants",
};
