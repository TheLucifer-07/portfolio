import { site } from "./site";
import { codechef, leetcode } from "./problemSolving";

// Geometry is the PDF's placement guide, in pixels of the original 1536 x 1024 artwork.
// cx, cy = centre of the fitted key base; w, h = base size.
export const DEVICE = { width: 1536, height: 1024 };

// Screen box from the PDF, as a percentage of the image.
export const SCREEN = { left: 21.8, top: 17.9, width: 56.9, height: 15.3, rotate: -3, skew: 5 };

// Keycap rotation and horizontal skew from the PDF.
export const KEY_TRANSFORM = { rotate: -3.2, skew: 4.8 };

const INK = "#66271B"; // brown ink on light caps
const CREAM = "#FDE3CF"; // cream ink on dark caps

// kind: "scroll" jumps to a section of this page; "external" opens a new tab; "mail" opens the mail app.
// title/description are what the screen types when a key is hovered or focused.
// One tonal family: garnet, rose, ivory, slate, graphite. Each key has a dark-theme and a light-theme colour set.
const P = {
  garnet: { d: ["#C9405C", "#8A2640", "#FFF2F4"], l: ["#B42E4E", "#7D1A33", "#FFFFFF"] },
  deep: { d: ["#7A1F38", "#4A1122", "#FBE6EA"], l: ["#8A2441", "#5A1327", "#FFF1F4"] },
  rose: { d: ["#E3A0B0", "#B26F80", "#3A1420"], l: ["#EDB5C1", "#BF7B8B", "#3B1520"] },
  ivory: { d: ["#ECE7DE", "#B9B3A6", "#2A2429"], l: ["#F8F4EC", "#C9C1B2", "#2A2429"] },
  slate: { d: ["#5A5B66", "#383941", "#F1EEE9"], l: ["#7C7D89", "#55565F", "#FFFFFF"] },
  graphite: { d: ["#2F3037", "#17181C", "#ECE7DE"], l: ["#3C3D45", "#1F2025", "#F5F2EC"] },
  ink: { d: ["#1F2026", "#0C0C0F", "#FFFFFF"], l: ["#2B2C33", "#141418", "#FFFFFF"] },
};
const tone = (name) => ({ face: P[name].d[0], base: P[name].d[1], ink: P[name].d[2], light: { face: P[name].l[0], base: P[name].l[1], ink: P[name].l[2] } });

// kind: "scroll" jumps to a section of this page; "external" opens a new tab; "mail" opens the mail app.
// title/description are what the screen types when a key is hovered or focused.
export const consoleKeys = [
  { id: "p", row: "top", cx: 379, cy: 590, w: 156, h: 130, letter: "P", caption: "PROJECTS", kind: "scroll", target: "projects", ...tone("garnet"), title: "SELECTED PROJECTS", description: "Four projects with screenshots, code and live demos." },
  { id: "o1", row: "top", cx: 580, cy: 580, w: 156, h: 130, letter: "O", caption: "ABOUT", kind: "scroll", target: "about", ...tone("ivory"), title: "ABOUT ME", description: "Who I am, what I study and what I am working toward." },
  { id: "r", row: "top", cx: 782, cy: 570, w: 156, h: 130, letter: "R", caption: "APPROACH", kind: "scroll", target: "what-i-do", ...tone("rose"), title: "HOW I WORK", description: "Principles, each tied to something I built." },
  { id: "t", row: "top", cx: 982, cy: 559, w: 156, h: 130, letter: "T", caption: "STACK", kind: "scroll", target: "skills", ...tone("graphite"), title: "WHAT I BUILD WITH", description: "Languages, frameworks and tools, grouped by real use." },
  { id: "f", row: "top", cx: 1184, cy: 548, w: 156, h: 130, letter: "F", caption: "CERTS", kind: "scroll", target: "certifications", ...tone("slate"), title: "CERTIFICATIONS", description: "Certificates, with previews and the original PDFs." },
  { id: "o2", row: "bottom", cx: 355, cy: 783, w: 98, h: 108, letter: "O", caption: "RÉSUMÉ", kind: "external", href: site.resume, ...tone("ivory"), title: "OPEN RÉSUMÉ", description: "My résumé as a PDF, in a new tab." },
  { id: "l", row: "bottom", cx: 479, cy: 776, w: 98, h: 108, letter: "L", caption: "LINKEDIN", kind: "external", href: site.links.linkedin, ...tone("deep"), title: "LINKEDIN", description: "Connect with me, in a new tab." },
  { id: "i", row: "bottom", cx: 602, cy: 770, w: 98, h: 108, letter: "I", caption: "INBOX", kind: "mail", href: `mailto:${site.email}`, ...tone("garnet"), title: "EMAIL ME", description: site.email },
  { id: "o3", row: "bottom", cx: 728, cy: 763, w: 98, h: 108, letter: "O", caption: "PROBLEMS", kind: "scroll", target: "problem-solving", ...tone("slate"), title: "PROBLEM SOLVING", description: `CodeChef ${codechef.stars}-star, ${leetcode.solved} solved on LeetCode.` },
  { id: "star", row: "bottom", cx: 852, cy: 756, w: 98, h: 108, letter: "\u2726", caption: "GITHUB", kind: "external", href: site.links.github, ...tone("rose"), title: "GITHUB", description: "Source code for my projects, in a new tab." },
  { id: "enter", row: "bottom", cx: 1135, cy: 745, w: 374, h: 112, letter: "\u21B5", caption: "LET'S TALK", kind: "scroll", target: "connect", wide: true, ...tone("ink"), title: "LET'S TALK", description: "Email, LinkedIn, GitHub and résumé." },
];

export const SCREEN_META = "CHANDU / DEVELOPER INDEX";
