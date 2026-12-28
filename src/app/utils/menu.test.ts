import { describe, expect, it } from "vitest";
import {
  createEmptyMenuDay,
  formatMenuRepeats,
  menuTabValue,
  parseMenuTabIndex,
} from "@/src/app/utils/menu";

describe("menuTabValue", () => {
  it("builds tab value from index", () => {
    expect(menuTabValue(0)).toBe("menu-0");
    expect(menuTabValue(2)).toBe("menu-2");
  });
});

describe("parseMenuTabIndex", () => {
  it("parses valid tab values", () => {
    expect(parseMenuTabIndex("menu-0")).toBe(0);
    expect(parseMenuTabIndex("menu-12")).toBe(12);
  });

  it("returns null for invalid values", () => {
    expect(parseMenuTabIndex("extra")).toBeNull();
    expect(parseMenuTabIndex("menu-x")).toBeNull();
  });
});

describe("createEmptyMenuDay", () => {
  it("creates empty meals", () => {
    expect(createEmptyMenuDay()).toEqual({
      breakfast: [],
      lunch: [],
      dinner: [],
    });
  });
});

describe("formatMenuRepeats", () => {
  it("formats repeat counts", () => {
    expect(formatMenuRepeats([2, 1])).toBe("Меню 1 — 2×, Меню 2 — 1×");
  });
});
