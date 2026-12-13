import Hero from "../../components/Hero";
import ProjectGrid from "../../components/ProjectGrid";
import { CTA, Pill, T } from "../../components/Ui";

export const metadata = { title: "Projets / Projects" };

export default function Projects() {
  return (
    <>
      <Hero title={{ fr: "Projets", en: "Projects" }} />
      <section className="sec">
        <Pill v={{ fr: "Réalisations", en: "Work" }} />
        <h2 className="h2"><T v={{ fr: "Mes projets", en: "My projects" }} /></h2>
        <ProjectGrid />
      </section>
      <CTA />
    </>
  );
}
