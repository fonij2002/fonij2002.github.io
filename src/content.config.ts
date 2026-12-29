import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const sourceSchema = z.object({
  title: z.string(),
  author: z.string(),
  publishedYear: z.string().optional(),
  url: z.url().optional(),
  chapters: z.array(z.string()).default([]).optional(),
});

const thoughts = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "./src/content/thoughts",
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const SkillTagSchema = z.enum([
  "Frontend",
  "Backend",
  "AI",
  "Programming",
  "Git",
  "SWE",
  "Fundamental",
  "HTML",
  "CSS",
  "Tailwind",
  "React",
  "Next.js",
  "Javascript",
  "Typescript",
  "Django",
  "Python",
  "Devops",
  "Docker",
  "Fastify",
  "Algorithm",
  "Data Structure",
  "Blockchain",
]);

const skills = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "./src/content/skills",
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(SkillTagSchema).default([]),
    draft: z.boolean().default(true),
    learnable: z.boolean().default(true),
    sources: z.array(sourceSchema).default([]),
    icon: z.string().min(1).default("lucide:book-open"),
    iconColor: z
      .string()
      .regex(/^#[0-9a-fA-F]{6}$/)
      .default("#a3a3a3"),
  }),
});

export const collections = {
  thoughts,
  skills,
};
