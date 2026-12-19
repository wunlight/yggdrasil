import amigo from "~/assets/images/projects/amigo/cashier.png";
import apilogik from "~/assets/images/projects/apilogik.png";
import datis from "~/assets/images/projects/datis.png";
import eragon from "~/assets/images/projects/eragon.png";

export const PROJECTS: Project[] = [
  {
    id: "amigo",
    title: "POS System - Amigo Motor",
    blogTitle: ["POS System", "Amigo Motor"],
    thumbnail: amigo,
    techStacks: [
      { name: "Go", severity: "primary" },
      { name: "TypeScript", severity: "plain" },
      { name: "Nuxt", severity: "success" },
      { name: "PostgreSQL", severity: "warn" },
    ],
    links: {
      github: "https://github.com/wunlight/amigo-workshop",
      blog: true,
    },
    featured: true,
    component: defineAsyncComponent(() => import("~/components/project/amigo.vue")),
  },
  {
    id: "apilogik",
    title: "Realtime Fire Panel Monitoring - Apilogik Watch",
    blogTitle: ["Realtime Monitoring", "Apilogik Watch"],
    thumbnail: apilogik,
    techStacks: [
      { name: "TypeScript", severity: "plain" },
      { name: "Vue", severity: "success" },
      { name: "Leaflet", severity: "secondary" },
    ],
    links: {
      live: "https://apilogik.com/",
      blog: true,
    },
    featured: true,
    component: defineAsyncComponent(() => import("~/components/project/apilogik.vue")),
  },
  {
    id: "datis",
    title: "DATIS - Company Profile",
    thumbnail: datis,
    techStacks: [
      { name: "Nuxt", severity: "success" },
      { name: "Express.js", severity: "plain" },
    ],
    links: {
      live: "https://datis.co.id/",
    },
    featured: true,
  },
  {
    id: "eragon",
    title: "Eragon - Company Profile",
    thumbnail: eragon,
    techStacks: [
      { name: "Nuxt", severity: "success" },
      { name: "Express.js", severity: "plain" },
    ],
    links: {
      live: "https://www.eragon.co.id/",
    },
  },
];
