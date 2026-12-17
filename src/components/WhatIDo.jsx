import { codechef, leetcode } from "../data/problemSolving";
import { processSteps } from "../data/process";
import Reveal from "./Reveal";
import Section from "./Section";

// How I approach the work, in my own words, each tied to something I actually built.
const principles = [
  { code: "A", title: "Full stack", text: "Start from the person's task and the data it creates, then build the thinnest path through interface, API and database. EduNexes began as four separate student tools and ended as one login.", evidence: "EduNexes" },
  { code: "B", title: "Backend", text: "Keep routes thin, scope every record to its owner, and fail in a way the client can handle. TRACER separates routes, controllers, services and models so each can change on its own.", evidence: "TRACER" },
  { code: "C", title: "Frontend", text: "Design the empty, loading and error states along with the main path, then review the screen in a browser instead of trusting the code. Interaction detail comes after the structure holds.", evidence: "Relay, this site" },
  { code: "D", title: "Applied AI", text: "Treat an LLM as an unreliable dependency. Fixed prompts per task, a model fallback, and a local fallback when the API is down. TRACER computes the metrics first and asks Gemini only to interpret them.", evidence: "TRACER, EduNexes" },
  { code: "E", title: "Architecture", text: "Separate what changes from what does not, and write down what I would improve. My own list so far: tests, tighter CORS, rate limiting, and splitting one oversized server file.", evidence: "EduNexes, Hailey" },
  { code: "F", title: "Problem solving", text: `Small problems, often, to keep fundamentals sharp: ${leetcode.solved} solved on LeetCode and a ${codechef.stars}-star CodeChef rating of ${codechef.rating.toLocaleString("en-IN")} across ${codechef.contests} contests.`, evidence: "Problem solving section", href: "#problem-solving" },
];

function WhatIDo() {
  return (
    <Section id="what-i-do" title="How I approach the work" accentFrom={3} lead="Skills say what I use; this says how I use it. Each principle is tied to something I actually built.">
      <ol className="principles">
        {principles.map((p, i) => (
          <Reveal as="li" key={p.code} delay={(i % 2) * 0.08} className="principle">
            <div>
              <h3 className="font-display text-3xl">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
              <p className="eyebrow mt-4"><b>Evidence</b> &nbsp; {p.href ? <a href={p.href} className="link">{p.evidence}</a> : p.evidence}</p>
            </div>
          </Reveal>
        ))}
      </ol>
      <Reveal className="pipeline-wrap">
        <h3 className="display-m">From idea to <span className="italic">deployed</span></h3>
        <ol className="pipeline">
          {processSteps.map((step, i) => (
            <li key={step.title} className="pipeline-step" style={{ "--i": i }}><h4 className="text-sm font-semibold">{step.title}</h4><p className="mt-1 text-xs leading-relaxed text-muted">{step.text}</p></li>
          ))}
        </ol>
      </Reveal>
    </Section>
  );
}
export default WhatIDo;
