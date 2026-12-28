import { describe, expect, it } from "vitest";
import { makeUniqueSlug } from "@/src/app/utils/uniqueSlug";

describe("makeUniqueSlug", () => {
  it("returns base slug when free", () => {
    expect(makeUniqueSlug("Поход", ["drugoe"])).toBe("pohod");
  });

  it("adds numeric suffix on collision", () => {
    expect(makeUniqueSlug("Поход", ["pohod"])).toBe("pohod-2");
    expect(makeUniqueSlug("Поход", ["pohod", "pohod-2"])).toBe("pohod-3");
  });

  it("ignores excluded slug when renaming", () => {
    expect(makeUniqueSlug("Поход", ["pohod", "pohod-2"], "pohod")).toBe("pohod");
  });
});
