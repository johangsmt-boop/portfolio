import Link from "next/link";
import Hero from "../components/Hero";
import ScrollText from "../components/ScrollText";
import Skills from "../components/Skills";
import ProjectGrid from "../components/ProjectGrid";
import { Btn, CTA, Pill, T } from "../components/Ui";
import { ME } from "../lib/data";

export default function Home() {
  return (
    <>
      <Hero tall title={{ fr: ME.name, en: ME.name }}
        sub={{ fr: "Étudiant en BTS SIO option SLAM, à la recherche d’un stage.", en: "BTS SIO (SLAM) student, looking for an internship." }}>
        <Btn href="/projects" main><T v={{ fr: "Voir mes projets", en: "See my projects" }} /></Btn>
        <Btn href="/contact"><T v={{ fr: "Me contacter", en: "Contact me" }} /></Btn>
      </Hero>
      <section className="sec">
        <Pill v={{ fr: "Profil", en: "Profile" }} />
        <ScrollText parts={{
          fr: [{ t: "Je crée des sites et des applications web, " , g: false }, { t: "et j’apprends en montant mes propres projets.", g: true }],
          en: [{ t: "I build websites and web applications, ", g: false }, { t: "and I learn by building my own projects.", g: true }],
        }} />
        <Skills />
      </section>
      <section className="sec plain">
        <Pill v={{ fr: "Projets", en: "Projects" }} />
        <h2 className="h2"><T v={{ fr: "Ce que j’ai construit", en: "What I’ve built" }} /></h2>
        <ProjectGrid />
        <p style={{ marginTop: 24 }}><Link href="/projects" className="more"><T v={{ fr: "Tous les projets", en: "All projects" }} /> →</Link></p>
      </section>
      <CTA />
    </>
  );
}
