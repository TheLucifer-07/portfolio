import { useInView } from "framer-motion";
import { useRef } from "react";
import { codechef, codeforces, collegeContest, leetcode, starBands } from "../data/problemSolving";
import CountUp from "./CountUp";
import Reveal from "./Reveal";
import Section from "./Section";

const fmt = (n) => n.toLocaleString("en-IN");
const link = "link";

// Adds is-in once the module scrolls into view, which starts the gauge and bar animations.
function useEnter() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  return [ref, inView ? "is-in" : ""];
}
const GAUGE_MIN = 1000;
const GAUGE_MAX = 2700;
const pct = (rating) => ((rating - GAUGE_MIN) / (GAUGE_MAX - GAUGE_MIN)) * 100;

function Stat({ label, value, note }) {
  return <div className="stat"><dt>{label}</dt><dd>{value}{note && <span>{note}</span>}</dd></div>;
}

// CodeChef: where the rating sits on the star scale, and the two verified readings so far.
function CodeChefModule() {
  const c = codechef;
  const [ref, cls] = useEnter();
  return (
    <article ref={ref} className={`ps-module ${cls}`} aria-labelledby="cc-title">
      <header className="ps-head">
        <h3 id="cc-title" className="ps-name">CodeChef</h3>
        <a href={c.href} target="_blank" rel="noopener noreferrer" className={`text-sm ${link}`} aria-label={`CodeChef @${c.handle} (opens in a new tab)`}>@{c.handle}</a>
      </header>
      <div className="ps-grid">
        <div>
          <p className="ps-readout"><CountUp value={c.rating} /></p>
          <p className="mt-1 text-sm text-muted">{c.stars}-star · Division {c.division} · {c.country}</p>
          <p className="mt-1 text-xs text-accentText" aria-label={`${c.stars} stars`}>{"★".repeat(c.stars)}{"☆".repeat(7 - c.stars)}</p>
        </div>
        <div>
          <div className="gauge" role="img" aria-label={`Rating ${c.rating} sits in the ${c.stars}-star band, which runs from 1600 to 1799`}>
            <div className="gauge-bands">
              {starBands.map((b) => (<span key={b.stars} data-here={b.stars === c.stars} style={{ left: `${pct(b.from)}%`, width: `${pct(b.to) - pct(b.from)}%` }}><i>{b.stars}★</i></span>))}
            </div>
            <span className="gauge-marker" style={{ "--p": `${pct(c.rating)}%` }}><b>{fmt(c.rating)}</b></span>
          </div>
          <p className="mt-6 text-xs text-muted">CodeChef star bands: 1★ under 1400, 2★ 1400 to 1599, 3★ 1600 to 1799, up to 7★ at 2500 and above.</p>
        </div>
        <dl className="stats">
          <Stat label="Contests" value={<CountUp value={c.contests} />} /><Stat label="Global rank" value={<CountUp value={c.globalRank} />} />
          <Stat label="Country rank" value={<CountUp value={c.countryRank} />} note=" India" /><Stat label="Problems solved" value={<CountUp value={c.problemsSolved} />} />
        </dl>
      </div>
      <div className="ps-progress">
        <p className="text-[11px] uppercase tracking-[0.18em] text-muted">Progression, two verified readings</p>
        <div className="ps-steps">
          <div><b>{fmt(c.earlier.rating)}</b><span>{c.earlier.asOf} · peak {fmt(c.earlier.peak)} · {c.earlier.contests} contests</span></div>
          <div className="ps-step-arrow" aria-hidden="true"><i>{c.lastContest.change}</i><span>{c.lastContest.name}, {c.lastContest.date}</span></div>
          <div><b>{fmt(c.rating)}</b><span>{c.verifiedOn} · new peak · {c.contests} contests</span></div>
        </div>
      </div>
      <p className="mt-4 text-xs text-muted">Badges: {c.badges.join(", ")}.</p>
    </article>
  );
}

// LeetCode: how the solved problems split by difficulty, and the activity numbers the profile shows.
function LeetCodeModule() {
  const l = leetcode;
  const [ref, cls] = useEnter();
  const parts = [{ key: "easy", label: "Easy", ...l.easy }, { key: "medium", label: "Medium", ...l.medium }, { key: "hard", label: "Hard", ...l.hard }];
  return (
    <article ref={ref} className={`ps-module ${cls}`} aria-labelledby="lc-title">
      <header className="ps-head">
        <h3 id="lc-title" className="ps-name">LeetCode</h3>
        <a href={l.href} target="_blank" rel="noopener noreferrer" className={`text-sm ${link}`} aria-label={`LeetCode @${l.handle} (opens in a new tab)`}>@{l.handle}</a>
      </header>
      <div className="ps-grid">
        <div>
          <p className="ps-readout"><CountUp value={l.solved} /></p>
          <p className="mt-1 text-sm text-muted">problems solved</p>
          <p className="mt-1 text-sm text-muted">Contest rating <CountUp value={l.contestRating} /> · {l.contestsAttended} contests</p>
        </div>
        <div>
          <div className="seg" role="img" aria-label={`Solved by difficulty: ${l.easy.solved} easy, ${l.medium.solved} medium, ${l.hard.solved} hard`}>
            {parts.map((p) => <span key={p.key} data-k={p.key} style={{ "--w": (p.solved / l.solved) * 100 }} />)}
          </div>
          <ul className="seg-legend">{parts.map((p) => (<li key={p.key}><i data-k={p.key} aria-hidden="true" /><b>{p.solved}</b> {p.label}<span> of {fmt(p.total)}</span></li>))}</ul>
          <div className="mt-6">
            <p className="flex justify-between text-xs text-muted"><span>Active days in the past year</span><span>{l.activeDays} of 365</span></p>
            <div className="bar" role="img" aria-label={`${l.activeDays} active days out of 365`}><span style={{ "--w": (l.activeDays / 365) * 100 }} /></div>
          </div>
        </div>
        <dl className="stats">
          <Stat label="Submissions, past year" value={<CountUp value={l.submissionsYear} />} /><Stat label="Max streak" value={<CountUp value={l.maxStreak} />} note=" days" />
          <Stat label="Written in Java" value={<CountUp value={l.javaSolved} />} /><Stat label="Badge" value="50 Days" note=" 2026" />
        </dl>
      </div>
      <div className="ps-progress">
        <p className="text-[11px] uppercase tracking-[0.18em] text-muted">Progression, two readings</p>
        <div className="ps-steps">
          <div><b>{l.earlier.solved}</b><span>{l.earlier.asOf} · {l.earlier.easy}/{l.earlier.medium}/{l.earlier.hard} · {l.earlier.contests} contest</span></div>
          <div className="ps-step-arrow" aria-hidden="true"><i>+{l.solved - l.earlier.solved}</i><span>solved in 19 days</span></div>
          <div><b>{l.solved}</b><span>{l.verifiedOn} · {l.easy.solved}/{l.medium.solved}/{l.hard.solved} · {l.contestsAttended} contests</span></div>
        </div>
      </div>
    </article>
  );
}

function ProblemSolving() {
  return (
    <Section id="problem-solving" title="Problem solving" accentFrom={1} lead="Competitive programming as engineering discipline: steady practice, contests, and numbers you can check." tint>
      <div className="space-y-10">
        <CodeChefModule />
        <LeetCodeModule />
        <Reveal as="p" className="ps-foot">
          <span><b>Codeforces</b> <a href={codeforces.href} target="_blank" rel="noopener noreferrer" className={link}>@{codeforces.handle}</a>: {codeforces.rank}, rating {codeforces.rating} ({codeforces.verifiedOn}).</span>
          <span><b>{collegeContest.title}:</b> {collegeContest.result}.</span>
        </Reveal>
        <p className="text-xs leading-relaxed text-muted">These are dated snapshots, not live data. CodeChef was checked on its public profile page on {codechef.verifiedOn}; LeetCode comes from {leetcode.source.toLowerCase()} on {leetcode.verifiedOn}. To update, edit <code className="font-mono">src/data/problemSolving.js</code>.</p>
      </div>
    </Section>
  );
}
export default ProblemSolving;
