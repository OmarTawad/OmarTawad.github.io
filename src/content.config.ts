import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Use public-safe material only. Release decisions remain separate.
const projects = defineCollection({
  loader: glob({ base: "./src/content/projects", pattern: "**/*.md" }),
  schema: z.object({
    title: z.string().min(1),
    category: z.string(),
    summary: z.string(),
    problem: z.string().min(1),
    action: z.string().min(1),
    diagram: z.number().int().min(0).max(3),
    featured: z.boolean(),
    domain: z.string().min(1),
    kind: z.string().min(1),
    question: z.string().min(1),
    technologies: z.array(z.string().min(1)).min(1),
    context: z.string().min(1),
    caption: z.string().min(1),
    decisions: z.array(z.tuple([z.string().min(1), z.string().min(1)])).min(2),
    integration: z
      .array(z.tuple([z.string(), z.string(), z.string()]))
      .length(3)
      .optional(),
    evaluation: z.string().min(1),
    limits: z.string().min(1),
    evidence: z
      .object({
        url: z.url({ protocol: /^https$/, hostname: /^github\.com$/ }),
        revision: z.string().regex(/^[a-f0-9]{40}$/),
      })
      .optional(),
    results: z
      .array(
        z.object({
          metric: z.string().min(1),
          value: z.number(),
          unit: z.string().min(1),
          condition: z.string().min(1),
          source: z.url({ protocol: /^https$/ }),
          limitation: z.string().min(1),
        }),
      )
      .optional(),
    publicationApproval: z.enum(["pending", "approved"]),
    verification: z.enum(["owner-supplied", "verified"]),
    visibility: z.enum(["summary", "draft", "private"]).default("draft"),
  }),
});
export const collections = { projects };
