import { useEffect, useState } from "react";

// Which section is under the middle of the viewport. No scroll listener: IntersectionObserver only.
export default function useActiveSection(ids, ready = true) {
  const [active, setActive] = useState("");
  useEffect(() => {
    if (!ready) return undefined;
    const options = { rootMargin: "-45% 0px -50% 0px" };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    }, options);
    ids.map((id) => document.getElementById(id)).filter(Boolean).forEach((el) => observer.observe(el));
    const hero = document.getElementById("top");
    const heroObserver = new IntersectionObserver(([entry]) => entry.isIntersecting && setActive(""), options);
    if (hero) heroObserver.observe(hero);
    return () => {
      observer.disconnect();
      heroObserver.disconnect();
    };
  }, [ids, ready]);
  return active;
}
