import { z } from "zod";
import type { CustomLayout } from "@/src/app/types/layout";
import { makeUniqueSlug } from "./uniqueSlug";

export const maxTransferBytes = 5 * 1024 * 1024;
const lines = z.array(z.object({
  id: z.string().min(1),
  name: z.string(),
  unit: z.string().optional(),
  perPerson: z.number().nonnegative(),
})).refine(rows => new Set(rows.map(row => row.id)).size === rows.length);

const layout = z.object({
  slug: z.string().min(1),
  name: z.string().trim().min(1),
  people: z.int().positive(),
  days: z.int().min(1).max(90),
  patternLength: z.int().positive(),
  menus: z.array(z.object({ breakfast: lines, lunch: lines, dinner: lines })).min(1),
  extraProducts: lines,
  createdAt: z.int().nonnegative(),
  updatedAt: z.int().nonnegative(),
}).refine(value => value.patternLength === value.menus.length);

const bundle = z.object({
  version: z.literal(1),
  layouts: z.array(layout).min(1),
});

export function exportPlans(layouts: CustomLayout[]) {
  const data = bundle.parse({ version: 1, layouts });
  const file = new Blob([JSON.stringify(data)], { type: "application/json" });
  if (file.size > maxTransferBytes) throw new Error("Too large");
  return file;
}

export function importPlans(text: string, existing: CustomLayout[]): CustomLayout[] {
  const data = bundle.parse(JSON.parse(text));
  const slugs = existing.map(item => item.slug);
  const added = data.layouts.map(item => {
    const slug = makeUniqueSlug(item.name, slugs);
    slugs.push(slug);
    return { ...item, slug };
  });
  return [...added, ...existing];
}
