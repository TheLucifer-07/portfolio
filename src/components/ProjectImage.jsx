import { useState } from "react";
import Parallax from "./Parallax";

// A real screenshot in a quiet browser frame. If the file is missing it shows a clean placeholder.
function ProjectImage({ image, host, eager = false, parallax = false }) {
  const [failed, setFailed] = useState(false);
  const img = failed ? (
    <div className="flex aspect-[1.85/1] items-center justify-center px-6 text-center text-sm text-white/55">Screenshot coming soon</div>
  ) : (
    <img src={image.src} alt={image.alt} width="1800" height="973" loading={eager ? "eager" : "lazy"} decoding="async" onError={() => setFailed(true)} className="block aspect-[1.85/1] w-full object-cover object-top" />
  );
  return (
    <figure className="shot" onPointerMove={(event) => {
      if (event.pointerType !== "mouse") return;
      const r = event.currentTarget.getBoundingClientRect();
      event.currentTarget.style.setProperty("--mx", `${event.clientX - r.left}px`);
      event.currentTarget.style.setProperty("--my", `${event.clientY - r.top}px`);
    }}>
      <div className="shot-bar" aria-hidden="true"><i /><i /><i />{host && <span>{host}</span>}</div>
      {parallax && !failed ? <Parallax range={22} scale={1.1}>{img}</Parallax> : img}
    </figure>
  );
}
export default ProjectImage;
