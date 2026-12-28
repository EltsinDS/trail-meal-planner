function replaceYo(s: string) {
  return s.replace(/ё/g, "е").replace(/Ё/g, "Е");
}

const cyrillicToLatin: Record<string, string> = {
  а: "a",
  б: "b",
  в: "v",
  г: "g",
  д: "d",
  е: "e",
  ж: "zh",
  з: "z",
  и: "i",
  й: "y",
  к: "k",
  л: "l",
  м: "m",
  н: "n",
  о: "o",
  п: "p",
  р: "r",
  с: "s",
  т: "t",
  у: "u",
  ф: "f",
  х: "h",
  ц: "ts",
  ч: "ch",
  ш: "sh",
  щ: "sch",
  ъ: "",
  ы: "y",
  ь: "",
  э: "e",
  ю: "yu",
  я: "ya",
};

function transliterate(input: string) {
  return Array.from(input)
    .map((char) => {
      const lower = char.toLowerCase();
      const mapped = cyrillicToLatin[lower];
      if (!mapped) return char;
      return char === lower ? mapped : mapped;
    })
    .join("");
}

export function slugify(input: string) {
  const s = transliterate(replaceYo(input))
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");

  return s.length > 0 ? s : "layout";
}

export function normalizeSlugParam(slug: string) {
  try {
    return decodeURIComponent(slug);
  } catch {
    return slug;
  }
}

export function getCustomLayoutSlugFromPathname(pathname: string) {
  const match = pathname.match(/^\/custom\/([^/]+)/);
  return match ? normalizeSlugParam(match[1]) : "";
}
