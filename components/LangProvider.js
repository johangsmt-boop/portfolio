"use client";
import { createContext, useContext, useEffect, useState } from "react";

const Ctx = createContext(null);

export function LangProvider({ children }) {
  const [lang, setLang] = useState("fr");
  useEffect(() => {
    try { const s = localStorage.getItem("lang"); if (s === "fr" || s === "en") setLang(s); } catch (e) {}
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    try { localStorage.setItem("lang", lang); } catch (e) {}
  }, [lang]);
  const t = (v) => (typeof v === "string" ? v : v[lang]);
  return <Ctx.Provider value={{ lang, setLang, t }}>{children}</Ctx.Provider>;
}
export const useLang = () => useContext(Ctx);
