import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { navItems } from "../data/navigation";
import BrandMark from "./BrandMark";
import Magnetic from "./Magnetic";
import ThemeToggle from "./ThemeToggle";

function Navbar({ active, onNavigate }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const nav = useRef(null);

  useEffect(() => {
    let last = false;
    const onScroll = () => {
      const next = window.scrollY > 12;
      if (next !== last) { last = next; setScrolled(next); }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // One indicator slides to the active link, so the nav shows where you are and where you are going.
  useLayoutEffect(() => {
    const el = nav.current;
    if (!el) return undefined;
    const place = () => {
      const link = el.querySelector('[data-active="true"]');
      if (!link) { el.style.setProperty("--io", "0"); return; }
      const pad = parseFloat(getComputedStyle(link).paddingLeft) || 0;
      el.style.setProperty("--ix", `${link.offsetLeft + pad}px`);
      el.style.setProperty("--iw", `${link.offsetWidth - pad * 2}px`);
      el.style.setProperty("--io", "1");
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [active]);

  const go = (event, id) => {
    event.preventDefault();
    setOpen(false);
    // Wait a frame so the menu has closed before the scroll target is measured.
    window.requestAnimationFrame(() => window.requestAnimationFrame(() => onNavigate(id)));
  };

  return (
    <header className={`sticky top-0 z-50 border-b backdrop-blur-md transition-colors duration-500 ${scrolled || open ? "border-line bg-page/85" : "border-transparent bg-page/30"}`}>
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <a href="#top" onClick={(event) => go(event, "top")} className="brand" aria-label="Chandu, back to the top"><BrandMark />Chandu</a>
        <nav ref={nav} aria-label="Primary" className="main-nav hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <a key={item.id} href={`#${item.id}`} onClick={(event) => go(event, item.id)} aria-current={active === item.id ? "true" : undefined} className="nav-link" data-active={active === item.id}>{item.label}</a>
          ))}
          <span className="nav-indicator" aria-hidden="true" />
        </nav>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Magnetic className="hidden sm:inline-block">
            <a href="#connect" onClick={(event) => go(event, "connect")} className="btn btn--accent">Let&rsquo;s talk <span className="arrow" aria-hidden="true">&rarr;</span></a>
          </Magnetic>
          <button type="button" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((v) => !v)} className="burger lg:hidden" data-open={open}>
            <span /><span />
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="mobile-menu absolute inset-x-0 top-full border-b border-line bg-page lg:hidden">
          <ul className="wrap flex flex-col py-3">
            {[...navItems, { id: "connect", label: "Let's talk" }].map((item, i) => (
              <li key={item.id} className="mobile-link border-b border-line last:border-0" style={{ "--i": i }}>
                <a href={`#${item.id}`} onClick={(event) => go(event, item.id)} aria-current={active === item.id ? "true" : undefined} className={`block py-4 font-display text-3xl ${active === item.id ? "text-accentText" : ""}`}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
export default Navbar;
