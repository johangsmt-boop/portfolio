export const ME = {
  name: "johan Goasmat",
  email: "johan.gsmt@gmail.fr",
  github: "https://github.com/johangsmt-boop",
  linkedin: "https://www.linkedin.com/in/johan-goasmat-857862386/?locale=t",
  photo: "/1789224322988.jpg", // ex : "/me.jpg" (fichier dans /public)
};

export const NAV = [
  { href: "/", l: { fr: "Accueil", en: "Home" } },
  { href: "/about", l: { fr: "À propos", en: "About" } },
  { href: "/projects", l: { fr: "Projets", en: "Projects" } },
  { href: "/contact", l: { fr: "Contact", en: "Contact" } },
];

export const SKILLS = [
  { icon: "web", title: { fr: "Développement web", en: "Web development" }, items: ["HTML", "CSS", "JavaScript", "React (bases)"] },
  { icon: "data", title: { fr: "Back-end et données", en: "Back-end and data" }, items: ["PHP", "MySQL"] },
  { icon: "cms", title: { fr: "CMS", en: "CMS" }, items: ["WordPress", "Strapi"] },
  { icon: "net", title: { fr: "Réseaux et cybersécurité", en: "Networks and cybersecurity" }, items: [{ fr: "Serveur web auto-hébergé", en: "Self-hosted web server" }] },
];

export const PROJECTS = [
  { id: "portfolio", visual: "web", done: true, link: null,
    title: { fr: "Mon portfolio", en: "My portfolio" },
    desc: { fr: "Ce site : Next.js, Framer Motion et Lenis, en deux langues.", en: "This site: Next.js, Framer Motion and Lenis, in two languages." },
    tags: ["Next.js", "Framer Motion", "Lenis"] },
  { id: "serveur", visual: "server", done: true, link: null,
    title: { fr: "Serveur web maison", en: "Home web server" },
    desc: { fr: "Un serveur web hébergé chez moi : configuration réseau et sécurisation.", en: "A web server hosted at home: network setup and hardening." },
    tags: [{ fr: "Réseau", en: "Network" }, { fr: "Cybersécurité", en: "Cybersecurity" }, "Web"] },
  { id: "blog", visual: "blog", done: false, link: null,
    title: { fr: "Blog WordPress", en: "WordPress blog" },
    desc: { fr: "Un blog pour documenter ce que j’apprends en BTS SIO.", en: "A blog documenting what I learn during my BTS SIO." },
    tags: ["WordPress"] },
];

export const TIMELINE = [
  { date: { fr: "Rentré 2022-2025, BAC PRO", en: "Vocational Baccalaureate" },
    title: { fr: "BAC PRO CIEL", en: "Vocational Baccalaureate in CIEL" },
    text: { fr: "J'ai réaliser une premiere formation de 3ans en BAC PRO CIEL ou j'ai obtenu mon diplome mention bien.", en: "I completed a first 3-year program in a Bac Pro CIEL (vocational baccalaureate), where I earned my diploma with honors." },
    tags: [{ fr: "Réseau", en: "Network" }, { fr: "Cybersécurité", en: "Cybersecurity" }, { fr: "Développement", en: "Development" }] },
  { date: { fr: "Stage 2025", en: "Internship 2025" },
    title: { fr: "Laundren électronique", en: "Laundren Electronics" },
    text: { fr: "J'ai réalisé un stage chez Laundren électronique en developpment logiciel et apllication metier.", en: "I completed an internship at Laundren Electronics in software development and business applications." },
    tags: [{ fr: "Réseau", en: "Network" }, { fr: "Développement", en: "Development" }] },
  { date: { fr: "Stage 2025", en: "Internship 2025" },
    title: { fr: "AQTA", en: "AQTA" },
    text: { fr: "J'ai réalisé un stage chez AQTA en administration réseaux et cybersécurité.", en: "I completed an internship at AQTA in network administration and cybersecurity." },
    tags: [{ fr: "Réseau", en: "Network" }, { fr: "Cybersécurité", en: "Cybersecurity" }] },
  { date: { fr: "Rentrée 2026, BTS SIO", en: "Autumn 2026" },
    title: { fr: "Entrée en BTS SIO, option SLAM", en: "Starting BTS SIO, SLAM option" },
    text: { fr: "Début de ma formation en Solutions Logicielles et Applications Métiers.", en: "Start of my training in Software Solutions and Business Applications." },
    tags: [{ fr: "Réseau", en: "Network" }, { fr: "Cybersécurité", en: "Cybersecurity" }, { fr: "Développement", en: "Development" }] },
  { date: { fr: "Maintenant", en: "Now" }, state: "now",
    title: { fr: "Ce portfolio", en: "This portfolio" },
    text: { fr: "Je le construis avec Next.js, Framer Motion et Lenis.", en: "I’m building it with Next.js, Framer Motion and Lenis." },
    tags: ["Next.js", "Framer Motion", "Lenis"] },
  { date: { fr: "À venir", en: "Coming soon" }, state: "soon",
    title: { fr: "Blog WordPress", en: "WordPress blog" },
    text: { fr: "Un blog pour documenter ce que j’apprends.", en: "A blog documenting what I learn." },
    tags: ["WordPress"] },
  { date: { fr: "Objectif", en: "Goal" }, state: "soon",
    title: { fr: "Un stage", en: "An internship" },
    text: { fr: "Mettre mes compétences en pratique et apprendre en équipe.", en: "Put my skills into practice and learn within a team." } },
];
