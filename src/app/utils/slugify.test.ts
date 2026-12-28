import { describe, expect, it } from "vitest";
import {
  getCustomLayoutSlugFromPathname,
  normalizeSlugParam,
  slugify,
} from "@/src/app/utils/slugify";

describe("slugify", () => {
  it("transliterates cyrillic", () => {
    expect(slugify("Поход на Алтай")).toBe("pohod-na-altay");
  });

  it("returns layout for empty result", () => {
    expect(slugify("!!!")).toBe("layout");
  });
});

describe("normalizeSlugParam", () => {
  it("decodes uri component", () => {
    expect(normalizeSlugParam("test%20slug")).toBe("test slug");
  });
});

describe("getCustomLayoutSlugFromPathname", () => {
  it("extracts slug from custom path", () => {
    expect(getCustomLayoutSlugFromPathname("/custom/moy-pohod")).toBe("moy-pohod");
  });

  it("returns empty string for other paths", () => {
    expect(getCustomLayoutSlugFromPathname("/custom")).toBe("");
    expect(getCustomLayoutSlugFromPathname("/preset")).toBe("");
  });
});
