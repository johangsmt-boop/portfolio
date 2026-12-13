"use client";
import { SKILLS } from "../lib/data";
import { Reveal, T } from "./Ui";

const ICONS = {
  web: <path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" />,
  data: <><ellipse cx="12" cy="6" rx="7" ry="3" /><path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3" /></>,
  cms: <><rect x="4" y="4" width="16" height="16" rx="3" /><path d="M4 10h16M10 10v10" /></>,
  net: <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z" />,
};

export default function Skills() {
  return (
    <div className="cards">
      {SKILLS.map((s, i) => (
        <Reveal key={s.icon} delay={i * 0.1}>
          <article className="pcard">
            <div className="ico"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{ICONS[s.icon]}</svg></div>
            <div>
              <h3><T v={s.title} /></h3>
              <ul className="chips">{s.items.map((x, j) => <li key={j}><T v={x} /></li>)}</ul>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
