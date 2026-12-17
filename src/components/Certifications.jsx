import { useState } from "react";
import { certifications } from "../data/certifications";
import Section from "./Section";

const link = "link";
const Dt = ({ children }) => <dt className="eyebrow">{children}</dt>;

function Preview({ cert }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <div className="flex aspect-[1.4/1] items-center justify-center bg-band text-sm text-muted">Certificate image coming soon</div>;
  return <img key={cert.id} src={cert.image} alt={cert.alt} loading="lazy" decoding="async" onError={() => setFailed(true)} className="cert-img aspect-[1.4/1] w-full bg-white object-contain" />;
}

// A ledger of credentials on the left; the selected certificate is shown large on the right.
function Certifications() {
  const [selectedId, setSelectedId] = useState(certifications[0].id);
  const cert = certifications.find((c) => c.id === selectedId);
  return (
    <Section id="certifications" title="Completed and certified" accentFrom={2} lead="Credentials exactly as issued. Select one to read the details; the PDF opens in a new tab.">
      <div className="ledger">
        <ol className="ledger-list" aria-label="Certifications">
          {certifications.map((c) => (
            <li key={c.id}>
              <button type="button" onClick={() => setSelectedId(c.id)} aria-current={c.id === selectedId ? "true" : undefined} className="ledger-item" data-active={c.id === selectedId}>
                <span className="min-w-0"><span className="block text-base font-semibold tracking-tight">{c.title}</span><span className="block text-xs text-muted">{c.issuer}</span><span className="mt-1 block text-[11px] text-muted">{c.period}</span></span>
              </button>
            </li>
          ))}
        </ol>
        <div className="ledger-view" key={cert.id}>
          <a href={cert.pdf} target="_blank" rel="noopener noreferrer" aria-label={`Open the ${cert.title} certificate as a PDF (opens in a new tab)`} className="block overflow-hidden border border-line"><Preview cert={cert} /></a>
          <dl className="mt-5 grid gap-x-8 gap-y-3 text-sm sm:grid-cols-2">
            <div><Dt>Issued by</Dt><dd>{cert.issuer}</dd></div>
            <div><Dt>Completed</Dt><dd>{cert.period}</dd></div>
            <div><Dt>Result</Dt><dd className="text-accentText">{cert.result}{cert.detail ? `. ${cert.detail}` : ""}</dd></div>
            <div><Dt>{cert.credential?.label ?? "Credential ID"}</Dt><dd className="break-all font-mono text-xs">{cert.credential?.value ?? "Not printed on this certificate"}</dd></div>
            <div className="sm:col-span-2"><Dt>Verification</Dt><dd className="text-muted">{cert.verifyUrl ? <a href={cert.verifyUrl} target="_blank" rel="noopener noreferrer" className={link}>Verify online</a> : cert.verifyNote}</dd></div>
          </dl>
          <p className="mt-5"><a href={cert.pdf} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">Open the PDF</a></p>
        </div>
      </div>
    </Section>
  );
}
export default Certifications;
