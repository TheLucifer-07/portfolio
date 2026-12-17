// How I work, written from the projects I have built. No claims about outcomes or metrics.
export const processSteps = [
  { title: "Understand the problem", text: "Start with what the person is actually trying to do. For EduNexes that was four separate student tools; for TRACER it was the gap between what you plan and what happens." },
  { title: "Research and plan", text: "Decide the smallest version that proves the idea, and which parts are risky, such as an AI call that can fail or a feature that needs data I do not have yet." },
  { title: "Architecture", text: "Sketch the data and the API before the interface. TRACER separates routes, controllers, services and models so each part can change on its own." },
  { title: "UI and UX", text: "Design the main path first, then the empty, loading and error states. Screens are reviewed in a browser, not only in code." },
  { title: "Build", text: "Full-stack with React, Node and Express, usually MongoDB. I use AI coding tools to move faster and I read, run and change what they produce." },
  { title: "Test", text: "So far this is manual testing of each flow and of failure cases such as a missing API key. Automated tests are the next habit I am building." },
  { title: "Deploy", text: "Ship early to a live URL. My project demos run on Vercel, so problems with the real deployment show up while the project is still small." },
  { title: "Iterate", text: "Fix what real use shows, then document it. Each project lists what I would do next, and that list drives the next round." },
];
