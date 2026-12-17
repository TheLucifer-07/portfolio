import { useState } from "react";
import { journey, site } from "../data/site";
import { collegeContest } from "../data/problemSolving";
import MaskTitle from "./MaskTitle";
import Parallax from "./Parallax";
import Reveal from "./Reveal";

const facts = [
  ["Studying", `${site.education.degree}, ${site.education.school}`],
  ["Graduating", `${site.education.expected} · CGPA ${site.education.cgpa}`],
  ["Based in", "Visakhapatnam, India"],
  ["Direction", "A software engineering internship, then real products"],
];
const hackathons = [
  "EduNexes: HackerRank hackathon at MVGR, built independently.",
  "Relay: WoW hackathon at GITAM, Visakhapatnam.",
  "Hailey: online Metropolis hackathon, a team of five.",
];

function About() {
  const [failed, setFailed] = useState(false);
  const { portrait } = site;
  return (
    <section id="about" aria-labelledby="about-title" className="section section--tint">
      <div className="wrap">
        <h2 id="about-title" data-section-heading tabIndex={-1} className="sr-only">About {site.name}</h2>
        <Reveal as="p" delay={0.05} className="about-statement" aria-hidden="true">
          I turn ideas into working products: a React interface, an API behind it, a database, and <em>an LLM only where it earns its place.</em>
        </Reveal>
        <div className="about-grid">
          <Reveal variant="clip" className="about-portrait">
            {failed ? (
              <div className="flex aspect-[4/5] items-center justify-center border border-line text-sm text-muted">Portrait coming soon</div>
            ) : (
              <div className="portrait-wrap"><Parallax range={18} scale={1.08}><img src={portrait.src} alt={portrait.alt} width={portrait.width} height={portrait.height} loading="lazy" decoding="async" onError={() => setFailed(true)} className="portrait aspect-[4/5]" /></Parallax></div>
            )}
            <dl className="about-facts">{facts.map(([term, value]) => (<div key={term}><dt>{term}</dt><dd>{value}</dd></div>))}</dl>
          </Reveal>
          <div className="about-text">
            <Reveal className="space-y-5 text-lg leading-relaxed text-muted">
              <p><span className="text-fg">I&rsquo;m {site.name}.</span> Most of what I&rsquo;ve built came out of hackathons and personal experiments, and I&rsquo;ve used AI coding tools along the way. The skill I&rsquo;m working hardest on is the one that matters most for an engineer: being able to explain, debug and change every part of a system myself.</p>
              <p>I lead the Full Stack Development team in our college&rsquo;s Matrix Club: I plan workshops and learning roadmaps, coordinate members, guide project work and teach web development fundamentals to juniors. {collegeContest.title}: {collegeContest.result}.</p>
            </Reveal>
            <h3 className="subhead">Hackathons</h3>
            <Reveal as="ul" className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted marker:text-accent">{hackathons.map((h) => <li key={h}>{h}</li>)}</Reveal>
            <p className="mt-2 text-xs text-muted">Build experiences, not awards.</p>
            <h3 className="subhead">Journey so far</h3>
            <ol className="timeline mt-5">
              {journey.map((item, i) => (
                <Reveal as="li" key={item.what} delay={i * 0.05} y={16} className="timeline-item">
                  <p className="timeline-when">{item.when}</p><p className="font-display text-2xl">{item.what}</p><p className="text-sm text-muted">{item.note}</p>
                </Reveal>
              ))}
            </ol>
            <p className="mt-1 text-xs text-muted">Project months are each repository&rsquo;s first-commit month.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
export default About;
