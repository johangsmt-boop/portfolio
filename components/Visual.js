const P = { fill: "none", stroke: "currentColor", strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round" };
const O = { fill: "#ff5a1f", fillOpacity: 0.85, stroke: "none" };

export default function Visual({ k }) {
  return (
    <svg viewBox="0 0 200 120" {...P} aria-hidden="true">
      {k === "web" && <><rect x="14" y="14" width="172" height="92" rx="10" /><path d="M14 36h172" /><circle cx="28" cy="25" r="2.5" fill="currentColor" /><circle cx="38" cy="25" r="2.5" fill="currentColor" /><rect x="28" y="50" width="62" height="40" rx="5" {...O} /><path d="M104 54h66M104 68h50M104 82h58" /></>}
      {k === "server" && <><rect x="50" y="10" width="100" height="26" rx="6" /><rect x="50" y="46" width="100" height="26" rx="6" /><circle cx="64" cy="23" r="3" {...O} /><circle cx="64" cy="59" r="3" {...O} /><path d="M80 23h54M80 59h54M100 72v14M100 86H40v12M100 86h60v12" /><rect x="26" y="98" width="28" height="14" rx="4" {...O} /><rect x="146" y="98" width="28" height="14" rx="4" {...O} /></>}
      {k === "blog" && <><rect x="38" y="12" width="104" height="96" rx="8" /><rect x="52" y="26" width="60" height="14" rx="3" {...O} /><path d="M52 54h76M52 68h76M52 82h46" /><path d="M168 30l-40 54-4 14 14-5 40-54z" fill="#fff" /><path d="M158 44l12 9" /></>}
    </svg>
  );
}
