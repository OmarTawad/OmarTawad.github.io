import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Only public project summaries live here. Keep publication claims separate.
const projects = defineCollection({
  loader: glob({ base: "./src/content/projects", pattern: "**/*.md" }),
  schema: z.object({
    title: z.string().min(1),
    category: z.string(),
    summary: z.string(),
    problem: z.string().min(1),
    action: z.string().min(1),
    diagram: z.number().int().min(0).max(2),
    verification: z.enum(["owner-supplied", "verified"]),
    visibility: z.enum(["summary", "draft", "private"]).default("draft"),
  }),
});
export const collections = { projects };
