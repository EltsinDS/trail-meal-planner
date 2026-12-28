import { slugify } from "@/src/app/utils/slugify";

export function makeUniqueSlug(
  name: string,
  existingSlugs: string[],
  excludeSlug?: string,
) {
  const base = slugify(name);
  const used = new Set(
    existingSlugs.filter((slug) => slug !== excludeSlug),
  );

  if (!used.has(base)) return base;

  let i = 2;
  while (used.has(`${base}-${i}`)) i++;
  return `${base}-${i}`;
}
