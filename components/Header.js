"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useLang } from "./LangProvider";
import { NAV, ME } from "../lib/data";

const ease = [0.22, 1, 0.36, 1];

export default function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const { lang, setLang, t } = useLang();
  return (
    <>
      <div className="top">
        <Link href="/" className="logo">{ME.name.toUpperCase()}</Link>
        <div className="top-r">
          <div className="lang" role="group" aria-label="Langue / Language">
            {["fr", "en"].map((l) => (
              <button key={l} aria-pressed={lang === l} onClick={() => setLang(l)}>{l.toUpperCase()}</button>
            ))}
          </div>
          <button className="menu-btn" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><i /><i /></button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav className="overlay" initial={{ clipPath: "inset(0 0 100% 0 round 28px)" }}
            animate={{ clipPath: "inset(0 0 0% 0 round 28px)" }} exit={{ clipPath: "inset(0 0 100% 0 round 28px)" }}
            transition={{ duration: 0.7, ease }}>
            {NAV.map((n, i) => (
              <motion.div key={n.href} initial={{ y: 40, opacity: 0 }} exit={{ opacity: 0 }}
                animate={{ y: 0, opacity: 1, transition: { delay: 0.25 + i * 0.07, duration: 0.6, ease } }}>
                <Link href={n.href} onClick={() => setOpen(false)} className={path === n.href ? "on" : ""}>{t(n.l)}</Link>
              </motion.div>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
