"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Header from "./Header";
import { useLang } from "./LangProvider";

const ease = [0.22, 1, 0.36, 1];

export default function Hero({ title, sub, children, tall }) {
  const ref = useRef(null);
  const { lang, t } = useLang();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const inY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const inO = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section className={"hero" + (tall ? " tall" : "")} ref={ref}>
      <motion.div className="hero-bg" style={{ y: bgY }} aria-hidden="true">
        <motion.div className="stripe" style={{ left: "-5%", width: "38%", top: "29%" }}
          animate={{ x: [0, 40, 0] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} />
        <motion.div className="stripe" style={{ right: "-5%", width: "26%", top: "34%", opacity: 0.6 }}
          animate={{ x: [0, -50, 0] }} transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }} />
        <div className="ghost" />
      </motion.div>
      <Header />
      <motion.div className="hero-in" style={{ y: inY, opacity: inO }}>
        <h1 key={lang}>
          {t(title).split(" ").map((w, i) => (
            <span className="mask" key={i}>
              <motion.span initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 1, ease, delay: 0.15 + i * 0.12 }}>{w}</motion.span>
            </span>
          ))}
        </h1>
        {sub && <motion.p key={"s" + lang} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.8 }}>{t(sub)}</motion.p>}
        {children && <motion.div className="hero-cta" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>{children}</motion.div>}
      </motion.div>
    </section>
  );
}
