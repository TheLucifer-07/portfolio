import { navItems } from "../data/navigation";
import { site } from "../data/site";

function Footer({ onNavigate }) {
  return (
    <footer className="border-t border-line">
      <div className="wrap py-14">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_auto]">
          <div>
            <p className="font-display text-4xl">{site.name}</p>
            <p className="eyebrow mt-2">{site.designation}</p>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <li><a className="link" href={site.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub (opens in a new tab)">GitHub</a></li>
              <li><a className="link" href={site.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)">LinkedIn</a></li>
              <li><a className="link" href={site.links.codechef} target="_blank" rel="noopener noreferrer" aria-label="CodeChef (opens in a new tab)">CodeChef</a></li>
              <li><a className="link" href={site.links.leetcode} target="_blank" rel="noopener noreferrer" aria-label="LeetCode (opens in a new tab)">LeetCode</a></li>
              <li><a className="link" href={site.links.codeforces} target="_blank" rel="noopener noreferrer" aria-label="Codeforces (opens in a new tab)">Codeforces</a></li>
              <li><a className="link" href={`mailto:${site.email}`}>Email</a></li>
            </ul>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted md:flex-col md:items-end">
            {[...navItems, { id: "connect", label: "Let's talk" }].map((item) => (<a key={item.id} href={`#${item.id}`} onClick={(event) => (event.preventDefault(), onNavigate(item.id))} className="transition hover:text-fg">{item.label}</a>))}
          </nav>
        </div>
        <p className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6 text-xs text-muted">
          <span>&copy; {new Date().getFullYear()} {site.name}</span>
          <a href="#top" onClick={(event) => (event.preventDefault(), onNavigate("top"))} className="link">Back to top &uarr;</a>
        </p>
      </div>
    </footer>
  );
}
export default Footer;
