import amigo from "~/assets/images/projects/amigo/cashier.png";
import apilogik from "~/assets/images/projects/apilogik.png";
import datis from "~/assets/images/projects/datis.png";
import eragon from "~/assets/images/projects/eragon.png";
import heimdall from "~/assets/images/projects/heimdall.png";

export const PROJECTS: Project[] = [
  {
    id: "amigo",
    title: "Amigo Motor - POS System",
    blogTitle: ["POS System", "Amigo Motor"],
    thumbnail: amigo,
    techStacks: [
      { name: "Go", severity: "cyan" },
      { name: "TypeScript", severity: "" },
      { name: "Nuxt", severity: "lime" },
      { name: "PostgreSQL", severity: "amber" },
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
    title: "Apilogik Watch - Realtime Fire Alarm Monitoring",
    blogTitle: ["Realtime Monitoring", "Apilogik Watch"],
    thumbnail: apilogik,
    techStacks: [
      { name: "TypeScript", severity: "" },
      { name: "Vue", severity: "lime" },
      { name: "Leaflet", severity: "purple" },
    ],
    links: {
      live: "https://apilogik.com/",
      blog: true,
    },
    featured: true,
    component: defineAsyncComponent(() => import("~/components/project/apilogik.vue")),
  },
  {
    id: "heimdall",
    title: "Heimdall Prototype - 3D Spatial View",
    thumbnail: heimdall,
    techStacks: [
      { name: "TypeScript", severity: "cyan" },
      { name: "Three.js", severity: "" },
      { name: "PostgreSQL", severity: "amber" },
    ],
    links: {
      github: "https://github.com/wunlight/heimdall-prototype",
      live: "https://heimdall-prototype.vercel.app",
    },
    featured: true,
  },
  {
    id: "datis",
    title: "DATIS - Company Profile",
    thumbnail: datis,
    techStacks: [
      { name: "Nuxt", severity: "lime" },
      { name: "Express.js", severity: "" },
    ],
    links: {
      live: "https://datis.co.id/",
    },
  },
  {
    id: "eragon",
    title: "Eragon - Company Profile",
    thumbnail: eragon,
    techStacks: [
      { name: "Nuxt", severity: "lime" },
      { name: "Express.js", severity: "" },
    ],
    links: {
      live: "https://www.eragon.co.id/",
    },
  },
];
