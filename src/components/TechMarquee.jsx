import { useState } from "react";
import { skillMap } from "../data/skillMap";
import { tech } from "../data/tech";
import TechIcon from "./TechIcon";

// Only technologies with a real logo that I have built with. Learning items are not shown here.
const ids = skillMap.filter((s) => s.status === "built" && !s.learning && tech[s.id]?.icon).map((s) => s.id);

function List({ hidden }) {
  return (
    <ul className="marquee-list" aria-hidden={hidden || undefined} aria-label={hidden ? undefined : "Technologies I have built with"}>
      {ids.map((id) => (
        <li key={id} className="marquee-item"><TechIcon item={tech[id]} size={22} />{tech[id].name}</li>
      ))}
    </ul>
  );
}

// A slow, ambient strip of logos. It pauses on hover and focus, has a visible Pause control, and is a
// still, wrapped list for reduced motion.
function TechMarquee() {
  const [paused, setPaused] = useState(false);
  return (
    <div className="marquee" data-paused={paused}>
      <button type="button" className="marquee-toggle" aria-pressed={paused} onClick={() => setPaused((v) => !v)}>{paused ? "Play" : "Pause"} motion</button>
      <div className="marquee-viewport">
        <div className="marquee-track"><List /><List hidden /></div>
      </div>
    </div>
  );
}
export default TechMarquee;
