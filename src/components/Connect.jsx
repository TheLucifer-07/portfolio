import { useEffect, useRef, useState } from "react";
import { codechef, codeforces, leetcode } from "../data/problemSolving";
import { site } from "../data/site";
import Magnetic from "./Magnetic";
import MaskTitle from "./MaskTitle";
import ProfileIcon from "./ProfileIcon";
import Reveal from "./Reveal";

// The closing section: one big sentence, one big address, and every other way to reach me.
function Connect() {
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const copy = async () => {
    let text = "Email address copied.";
    try { await navigator.clipboard.writeText(site.email); } catch { text = "Copy is blocked in this browser. Select the address instead."; }
    setMessage(text);
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => { setMessage(""); setCopied(false); }, 3200);
  };
  const elsewhere = [
    { id: "linkedin", name: "LinkedIn", href: site.links.linkedin, sub: "Connect with me" },
    { id: "github", name: "GitHub", href: site.links.github, sub: "Source for my projects" },
    { id: "codechef", name: "CodeChef", href: codechef.href, sub: `${codechef.stars}-star · ${codechef.rating}` },
    { id: "leetcode", name: "LeetCode", href: leetcode.href, sub: `${leetcode.solved} solved` },
    { id: "codeforces", name: "Codeforces", href: codeforces.href, sub: `${codeforces.rank} · ${codeforces.rating}` },
  ];
  return (
    <section id="connect" aria-labelledby="connect-title" className="section connect">
      <div className="wrap">
        <MaskTitle as="h2" id="connect-title" data-section-heading tabIndex={-1} text="Let's build something meaningful." accentFrom={2} className="display-xl max-w-5xl outline-none" />
        <Reveal as="p" delay={0.1} className="lede mt-6 max-w-xl">I&rsquo;m looking for a software engineering internship where I can work on real products. If you&rsquo;re hiring, building something, or just want to compare notes, send me a message.</Reveal>
        <Reveal delay={0.15}>
          <a href={`mailto:${site.email}`} className="mail-link"><span className="mail-text">{site.email}</span><span className="mail-arrow" aria-hidden="true">&nearr;</span></a>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Magnetic><a href={`mailto:${site.email}`} className="btn btn--accent">Send the email <span className="arrow" aria-hidden="true">&rarr;</span></a></Magnetic>
            <button type="button" onClick={copy} className="btn btn--ghost" data-copied={copied}>{copied ? "Copied \u2713" : "Copy address"}</button>
            <a href={site.resume} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">Résumé (PDF)</a>
          </div>
          <p role="status" aria-live="polite" className="mt-3 min-h-[1.5rem] text-sm text-accentText">{message}</p>
        </Reveal>
        <Reveal as="ul" delay={0.2} className="elsewhere">
          {elsewhere.map((item) => (
            <li key={item.id}>
              <a href={item.href} target="_blank" rel="noopener noreferrer" aria-label={`${item.name} ${item.sub} (opens in a new tab)`} className="group">
                <ProfileIcon id={item.id} size={20} className="text-muted transition group-hover:text-accentText" />
                <span className="font-display text-2xl">{item.name}</span>
                <span className="text-xs text-muted">{item.sub}</span>
              </a>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
export default Connect;
