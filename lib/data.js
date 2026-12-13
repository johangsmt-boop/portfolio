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
