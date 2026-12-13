"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useLang } from "./LangProvider";

function Word({ w, g, range, progress }) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  return <motion.span style={{ opacity }} className={g ? "g" : ""}>{w} </motion.span>;
}

/* parts : { fr:[{t, g?}], en:[{t, g?}] } — g = texte en gris */
export default function ScrollText({ parts }) {
  const ref = useRef(null);
  const { lang, t } = useLang();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "start 0.25"] });
  const words = t(parts).flatMap((p) => p.t.split(" ").map((w) => ({ w, g: p.g })));
  return (
    <p className="lead" ref={ref} key={lang}>
      {words.map((x, i) => <Word key={i} {...x} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />)}
    </p>
  );
}
