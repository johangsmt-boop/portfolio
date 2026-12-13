"use client";
import { ME } from "../lib/data";
import { T } from "./Ui";

export default function Footer() {
  return (
    <footer className="foot">
      <span>© {new Date().getFullYear()} {ME.name}</span>
      <span><T v={{ fr: "BTS SIO option SLAM", en: "BTS SIO (SLAM)" }} /></span>
      <span><a href={ME.github} target="_blank" rel="noreferrer">GitHub</a> · <a href={ME.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></span>
    </footer>
  );
}
