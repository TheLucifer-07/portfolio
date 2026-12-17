import { AnimatePresence, m as M } from "framer-motion";
import { useState } from "react";
import { projects } from "../data/projects";
import { dur, ease } from "../lib/motion";
import ArchitectureDiagram from "./ArchitectureDiagram";
import Magnetic from "./Magnetic";
import MaskTitle from "./MaskTitle";
import ProjectImage from "./ProjectImage";
import Reveal from "./Reveal";
import Section from "./Section";
import Tabs from "./Tabs";

const hostOf = (url) => (url ? url.replace(/^https?:\/\//, "").replace(/\/$/, "") : "");
const Fact = ({ title, children, strong }) => (<div><h4>{title}</h4><p className={strong ? "strong" : undefined}>{children}</p></div>);
const TABS = [{ id: "overview", label: "Overview" }, { id: "architecture", label: "Architecture" }, { id: "engineering", label: "Engineering" }, { id: "screens", label: "Screens" }];
const LAYOUTS = ["wide", "left", "right", "wide"];

function CaseStudy({ project }) {
  const [tab, setTab] = useState("overview");
  return (
    <div className="case-inner">
      <Tabs tabs={TABS} value={tab} onChange={setTab} label={`${project.name} case study`} idPrefix={project.id} />
      <div role="tabpanel" id={`${project.id}-panel`} key={tab} aria-labelledby={`${project.id}-tab-${tab}`} tabIndex={0} className="case-panel">
        {tab === "overview" && (
          <div className="grid gap-x-12 gap-y-6 sm:grid-cols-2">
            <Fact title="Why I built it">{project.motivation}</Fact>
            <Fact title="Where it was built">{project.context}.</Fact>
            <Fact title="Approach">{project.approach}</Fact>
            <Fact title="Stack">{project.stack.join(", ")}</Fact>
          </div>
        )}
        {tab === "architecture" && <ArchitectureDiagram architecture={project.architecture} />}
        {tab === "engineering" && (
          <div className="grid gap-x-12 gap-y-6 lg:grid-cols-2">
            <div><h4 className="subhead !mt-0">Decisions</h4><ul className="mt-3 list-disc space-y-3 pl-5 text-sm leading-relaxed text-muted marker:text-accent">{project.decisions.map((d) => <li key={d}>{d}</li>)}</ul></div>
            <div><h4 className="subhead !mt-0">What I would do next</h4><p className="mt-3 text-sm leading-relaxed text-muted">{project.next}</p></div>
          </div>
        )}
        {tab === "screens" && <div className="grid gap-6 sm:grid-cols-2">{project.images.map((image) => <ProjectImage key={image.src} image={image} host={hostOf(project.links.live)} />)}</div>}
      </div>
    </div>
  );
}

// One project as a chapter. The layout varies (wide, left, right) so no two read the same.
function Chapter({ project, index, layout }) {
  const [open, setOpen] = useState(false);
  const caseId = `case-${project.id}`;
  const head = (
    <>
      <MaskTitle as="h3" text={project.name} className="chapter-title" />
      <Reveal as="p" delay={0.1} className="chapter-kind">{project.kind}</Reveal>
    </>
  );
  const body = (
    <Reveal delay={0.1}>
      <p className="lede">{project.summary}</p>
      <div className="facts sm:grid-cols-2">
        <Fact title="Problem">{project.problem}</Fact>
        <Fact title="My contribution" strong>{project.contribution}</Fact>
      </div>
      <p className="stack-line" aria-label="Technology stack">{project.stack.map((item) => <span key={item}>{item}</span>)}</p>
      <div className="chapter-actions">
        <Magnetic><button type="button" className="btn" aria-expanded={open} aria-controls={caseId} onClick={() => setOpen((v) => !v)}>{open ? "Close case study" : "Read the case study"} <span className="arrow" aria-hidden="true">{open ? "↑" : "→"}</span></button></Magnetic>
        {project.links.live && <a href={project.links.live} target="_blank" rel="noopener noreferrer" className="link">Live demo</a>}
        <a href={project.links.source} target="_blank" rel="noopener noreferrer" className="link">GitHub</a>
        {project.links.team && <a href={project.links.team} target="_blank" rel="noopener noreferrer" className="link">Team repository</a>}
      </div>
    </Reveal>
  );
  const media = <Reveal variant="clip" className="chapter-media"><ProjectImage image={project.images[0]} host={hostOf(project.links.live)} parallax eager={index === 0} /></Reveal>;

  return (
    <article id={`project-${project.id}`} className={`chapter chapter--${layout}`} aria-label={project.name}>
      <div className="chapter-grid">
        {layout === "wide" ? (<>{media}<div className="chapter-head">{head}</div><div className="chapter-body">{body}</div></>) : (<>{media}<div className="chapter-text">{head}<div className="mt-6">{body}</div></div></>)}
      </div>
      <AnimatePresence initial={false}>
        {open && (
          <M.div key="case" id={caseId} className="case" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: dur.base, ease }}>
            <CaseStudy project={project} />
          </M.div>
        )}
      </AnimatePresence>
    </article>
  );
}

function Projects() {
  return (
    <Section id="projects" title="Things I have built" accentFrom={2} lead="Four projects, told as engineering case studies: the problem, the architecture, what I built, and what I would change.">
      {projects.map((project, index) => <Chapter key={project.id} project={project} index={index} layout={LAYOUTS[index % LAYOUTS.length]} />)}
    </Section>
  );
}
export default Projects;
