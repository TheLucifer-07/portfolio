// Layered architecture drawn from the project's data. The numbered flow list beneath it tells the
// same story in words, so the diagram is never the only way to read it.
function ArchitectureDiagram({ architecture }) {
  return (
    <div>
      <ol className="arch" aria-label="Architecture, left to right">
        {architecture.layers.map((layer) => (
          <li key={layer.label} className="arch-layer">
            <p className="arch-label">{layer.label}</p>
            <ul className="arch-nodes">
              {layer.nodes.map((node) => (
                <li key={node.name} className="arch-node"><span className="arch-name">{node.name}</span><span className="arch-detail">{node.detail}</span></li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
      <h4 className="mt-8 font-mono text-xs uppercase tracking-[0.18em] text-accentText">How a request moves</h4>
      <ol className="mt-3 space-y-2.5 text-sm leading-relaxed text-muted">
        {architecture.flows.map((flow, i) => (
          <li key={flow} className="flex gap-3"><span className="font-mono text-xs text-accentText" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span><span>{flow}</span></li>
        ))}
      </ol>
    </div>
  );
}
export default ArchitectureDiagram;
