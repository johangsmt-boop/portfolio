import Hero from "../../components/Hero";
import { Pill, Reveal, T } from "../../components/Ui";
import { ME } from "../../lib/data";

export const metadata = { title: "Contact" };

export default function Contact() {
  const rows = [
    { l: { fr: "E-mail", en: "Email" }, v: ME.email, href: `mailto:${ME.email}` },
    { l: "GitHub", v: ME.github.replace("https://", ""), href: ME.github },
    { l: "LinkedIn", v: ME.linkedin.replace("https://www.", ""), href: ME.linkedin },
  ];
  return (
    <>
      <Hero title={{ fr: "Contact", en: "Contact" }} sub={{ fr: "Un stage, un projet, une question ? Écris-moi.", en: "An internship, a project, a question? Write to me." }} />
      <section className="sec">
        <Pill v={{ fr: "Me joindre", en: "Reach me" }} />
        <div className="clist">
          {rows.map((r, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <a href={r.href} className="crow" {...(r.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>
                <b><T v={r.l} /></b><span>{r.v}</span><i>↗</i>
              </a>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
