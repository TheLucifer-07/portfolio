import { AnimatePresence, m as M } from "framer-motion";
import { useState } from "react";
import useReducedMotion from "../hooks/useReducedMotion";
import { mapProjects, skillMap, statusLabels } from "../data/skillMap";
import { tech } from "../data/tech";
import { dur, ease } from "../lib/motion";
import Reveal from "./Reveal";
import Section from "./Section";
import TechIcon from "./TechIcon";
import TechMarquee from "./TechMarquee";

const GROUPS = [
  { status: "built", title: "Built with", note: "In the code of the projects above." },
  { status: "practiced", title: "Practised", note: "Real use, but no project of its own yet." },
  { status: "learning", title: "Learning", note: "On my résumé. I am still building depth." },
];
const nameOf = (id) => tech[id]?.name ?? id;
const projectLabel = (id) => mapProjects.find((p) => p.id === id)?.label ?? id;

function Detail({ id, spring }) {
  const entry = skillMap.find((s) => s.id === id);
  const real = entry.projects.filter((p) => p !== "portfolio");
  const onSite = entry.projects.includes("portfolio");
  const scope = real.length ? `${real.length} ${real.length === 1 ? "project" : "projects"}${onSite ? " and this site" : ""}` : onSite ? "this site" : "";
  return (
    <>
      {spring ? (
        <M.div initial={{ scale: 0.55, rotate: -14, opacity: 0 }} animate={{ scale: 1, rotate: 0, opacity: 1 }} transition={{ type: "spring", stiffness: 280, damping: 16 }} style={{ display: "inline-block" }}>
          <TechIcon item={tech[id]} size={44} className="stack-detail-logo" />
        </M.div>
      ) : (
        <TechIcon item={tech[id]} size={44} className="stack-detail-logo" />
      )}
      <h3>{nameOf(id)}</h3>
      <p className="stack-detail-status">{statusLabels[entry.status]}{scope ? ` · ${scope}` : ""}</p>
      <p className="stack-detail-note">{entry.note}</p>
      {real.length > 0 && (
        <p className="stack-where">
          {real.map((p) => <a key={p} href={`#project-${p}`} className="link">{projectLabel(p)}</a>)}
        </p>
      )}
    </>
  );
}

// An index of technologies set as type. Bigger means more real use. Hover, focus or tap a name to read
// what the experience actually is. No bars, no dots, no percentages.
function Skills() {
  const reduced = useReducedMotion();
  const [selected, setSelected] = useState("react");
  return (
    <Section id="skills" title="What I build with" accentFrom={2} lead="Grouped by how much I have actually used each one. Select any name to see where it appears.">
      <div className="stack">
        <div className="stack-index">
          {GROUPS.map((group, g) => (
            <Reveal key={group.status} delay={g * 0.05} className="stack-group" data-status={group.status}>
              <div className="stack-group-head"><h3>{group.title}</h3><p>{group.note}</p></div>
              <ul className="stack-words">
                {skillMap.filter((s) => s.status === group.status).map((s, k) => (
                  <li key={s.id} style={{ "--k": k }}>
                    <button type="button" className="stack-word" aria-pressed={s.id === selected} onClick={() => setSelected(s.id)} onFocus={() => setSelected(s.id)} onPointerEnter={(e) => e.pointerType === "mouse" && setSelected(s.id)}>{nameOf(s.id).replace(/ /g, "\u00a0")}</button>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
        <aside className="stack-detail" aria-live="polite" aria-label="Selected technology">
          {reduced ? (
            <Detail id={selected} />
          ) : (
            <AnimatePresence mode="wait" initial={false}>
              <M.div key={selected} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: dur.fast, ease }}>
                <Detail id={selected} spring />
              </M.div>
            </AnimatePresence>
          )}
        </aside>
      </div>
      <TechMarquee />
    </Section>
  );
}
export default Skills;
