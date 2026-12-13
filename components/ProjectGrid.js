"use client";
import { PROJECTS } from "../lib/data";
import { Btn, Reveal, T } from "./Ui";
import Visual from "./Visual";

export default function ProjectGrid() {
  return (
    <div className="pgrid">
      {PROJECTS.map((p, i) => (
        <Reveal key={p.id} delay={i * 0.1}>
          <article className="pj">
            <div className="vis"><Visual k={p.visual} /></div>
            <span className={"status" + (p.done ? "" : " soon")}>
              <T v={p.done ? { fr: "Réalisé", en: "Done" } : { fr: "À venir", en: "Coming soon" }} />
            </span>
            <h3><T v={p.title} /></h3>
            <p className="muted"><T v={p.desc} /></p>
            <ul className="chips">{p.tags.map((x, j) => <li key={j}><T v={x} /></li>)}</ul>
            {p.link && <Btn href={p.link}><T v={{ fr: "Voir le projet", en: "View project" }} /></Btn>}
          </article>
        </Reveal>
      ))}
    </div>
  );
}
