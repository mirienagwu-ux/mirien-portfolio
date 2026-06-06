// projects.js — data for the Projects page.
// Keeping content in a data file (separate from the JSX) makes it easy to
// add/edit projects without touching layout code.
// 👉 EDIT these entries: swap in real screenshots (/images/...) and dates.

const projects = [
  {
    id: 1,
    title: "FEAT — Accountability App",
    meta: "Founder & Developer",
    date: "Completed: 2026 (in progress)",
    image: "/images/project-feat.svg",
    description:
      "A small-group habit and accountability app where five members keep each other on track, aimed at loosing weight and staying healthy. Fronted by a friendly mascot, “Lump.” I led product design and built the interface, focusing on a clean, motivating user experience.",
  },
  {
    id: 2,
    title: "TrueCare Connect",
    meta: "Founder & Developer",
    date: "Completed: 2026",
    image: "/images/project-resume.svg",
    description:
      " TrueCare Connect is a web app that uploads, tailors, and submits your job applications for you — automatically matching internationally trained professionals to roles in their field and applying on their behalf until the interviews start coming in. It also surfaces fully funded scholarships and remote jobs that hire African talent in US dollars.",
  },
  {
    id: 3,
    title: "MyCart — Hospital Records System",
    meta: "Software Design (Centennial College)",
    date: "Completed: 2025",
    image: "/images/project-mycart.svg",
    description:
      "A course project modelling a hospital records management system. I produced the full design: UML class diagrams, a Party Pattern class structure, and state and sequence diagrams to map the system's behaviour.",
  },
];

export default projects;
