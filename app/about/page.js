import Hero from "../../components/Hero";
import Skills from "../../components/Skills";
import { CTA, Pill, Reveal, T } from "../../components/Ui";
import { ME } from "../../lib/data";
import Timeline from "../../components/Timeline";

export const metadata = { title: "À propos / About" };

export default function About() {
  return (
    <>
      <Hero title={{ fr: "À propos", en: "About me" }} />
      <section className="sec">
        <Pill v={{ fr: "Qui suis-je", en: "Who am I" }} />
        <div className="about">
          <Reveal>
            <div
              className="photo"
              style={
                ME.photo
                  ? { background: `url(${ME.photo}) center/cover` }
                  : undefined
              }
            >
              {!ME.photo && (
                <svg viewBox="0 0 100 100" fill="#fff" aria-hidden="true">
                  <circle cx="50" cy="34" r="18" />
                  <path d="M14 100c2-26 18-38 36-38s34 12 36 38z" />
                </svg>
              )}
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="bio">
              <p>
                <T
                  v={{
                    fr: "Je suis étudiant en 1ʳᵉ année de BTS SIO, option SLAM (Solutions Logicielles et Applications Métiers). J’aime créer des sites et des applications web, et comprendre comment tout fonctionne, du code jusqu’au serveur.",
                    en: "I’m a first-year BTS SIO student, SLAM option (Software Solutions and Business Applications). I enjoy building websites and web apps, and understanding how everything works, from the code to the server.",
                  }}
                />
              </p>
              <p>
                <T
                  v={{
                    fr: "Pour progresser, je monte mes propres projets : mon portfolio, un serveur web hébergé chez moi, et bientôt un blog WordPress.",
                    en: "To keep improving, I build my own projects: my portfolio, a web server hosted at home, and soon a WordPress blog.",
                  }}
                />
              </p>
              <p>
                <T
                  v={{
                    fr: "Je recherche un stage pour mettre ces compétences en pratique et apprendre en équipe.",
                    en: "I’m looking for an internship to put these skills into practice and learn within a team.",
                  }}
                />
              </p>
            </div>
          </Reveal>
        </div>
      </section>
      <section className="sec">
        <Pill v={{ fr: "Parcours", en: "Journey" }} />
        <h2 className="h2">
          <T v={{ fr: "Mon parcours", en: "My journey" }} />
        </h2>
        <Timeline />
      </section>
      <section className="sec plain">
        <Pill v={{ fr: "Compétences", en: "Skills" }} />
        <h2 className="h2">
          <T v={{ fr: "Ce que je connais", en: "What I know" }} />
        </h2>
        <Skills />
      </section>
      <CTA />
    </>
  );
}
