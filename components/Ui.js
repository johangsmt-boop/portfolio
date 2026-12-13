"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { useLang } from "./LangProvider";
import { ME } from "../lib/data";

export function T({ v }) { return useLang().t(v); }
export const Pill = ({ v }) => <span className="pill"><T v={v} /></span>;

export function Btn({ href, main, children }) {
  const cls = "btn" + (main ? " main" : "");
  return href.startsWith("/") ? <Link href={href} className={cls}>{children}</Link>
    : <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>{children}</a>;
}

export const Reveal = ({ children, delay = 0, className }) => (
  <motion.div className={className} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-70px" }} transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>
);

export function CTA() {
  return (
    <Reveal className="cta">
      <h2><T v={{ fr: "Un stage, un projet, une question ?", en: "An internship, a project, a question?" }} /></h2>
      <Btn href={`mailto:${ME.email}`} main><T v={{ fr: "Me contacter", en: "Get in touch" }} /></Btn>
    </Reveal>
  );
}
