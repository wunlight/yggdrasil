import { defineCollection, defineContentConfig } from "@nuxt/content";
import { z } from "zod";

export default defineContentConfig({
  collections: {
    projects: defineCollection({
      type: "page",
      source: "projects/*.md",
      schema: z.object({
        projectId: z.string(),
      }),
    }),
    dumps: defineCollection({
      type: "page",
      source: "dumps/*.md",
      schema: z.object({
        dumpId: z.string(),
      }),
    }),
  },
});
