"use client";
import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { TIMELINE } from "../lib/data";
import { T } from "./Ui";

export default function Timeline() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.6"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <div className="tl" ref={ref}>
      <div className="tl-line" aria-hidden="true"><motion.i style={{ scaleY }} /></div>
      {TIMELINE.map((e, i) => (
        <motion.article key={i} className={"tl-item" + (i % 2 ? " right" : "")}
          initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
          <motion.span className="tl-dot" aria-hidden="true"
            initial={{ scale: 0.5, backgroundColor: "#d9d9d9" }}
            whileInView={{ scale: 1, backgroundColor: "#ff5a1f" }} viewport={{ once: true, margin: "-80px" }} />
          <div className="tl-card">
            <small className={"tl-date " + (e.state || "")}><T v={e.date} /></small>
            <h3><T v={e.title} /></h3>
            <p className="muted"><T v={e.text} /></p>
            {e.tags && <ul className="chips">{e.tags.map((x, j) => <li key={j}><T v={x} /></li>)}</ul>}
          </div>
        </motion.article>
      ))}
    </div>
  );
}