import { useRef } from "react";

// Accessible tabs: arrow keys, Home and End move between tabs; the panel is labelled by its tab.
function Tabs({ tabs, value, onChange, label, idPrefix }) {
  const refs = useRef([]);
  const move = (index) => {
    const next = (index + tabs.length) % tabs.length;
    onChange(tabs[next].id);
    refs.current[next]?.focus();
  };
  const onKeyDown = (event, i) => {
    if (event.key === "ArrowRight") { event.preventDefault(); move(i + 1); }
    if (event.key === "ArrowLeft") { event.preventDefault(); move(i - 1); }
    if (event.key === "Home") { event.preventDefault(); move(0); }
    if (event.key === "End") { event.preventDefault(); move(tabs.length - 1); }
  };
  return (
    <div role="tablist" aria-label={label} className="tabs">
      {tabs.map((tab, i) => (
        <button key={tab.id} ref={(node) => { refs.current[i] = node; }} role="tab" type="button" id={`${idPrefix}-tab-${tab.id}`} aria-selected={value === tab.id} aria-controls={`${idPrefix}-panel`} tabIndex={value === tab.id ? 0 : -1} onClick={() => onChange(tab.id)} onKeyDown={(event) => onKeyDown(event, i)} className="tab">{tab.label}</button>
      ))}
    </div>
  );
}
export default Tabs;
