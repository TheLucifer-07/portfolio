// The single page's sections, in order. Used by the navbar, the footer and the scroll helpers.
export const sections = [
  { id: "projects", label: "Work", code: "01" },
  { id: "about", label: "About", code: "02" },
  { id: "skills", label: "Stack", code: "03" },
  { id: "problem-solving", label: "Problems", code: "04" },
  { id: "certifications", label: "Credentials", code: "05" },
  { id: "what-i-do", label: "Approach", code: "06" },
  { id: "connect", label: "Let's Connect", code: "07" },
];
export const navItems = sections.filter((s) => s.id !== "connect");
export const sectionIds = sections.map((s) => s.id);
