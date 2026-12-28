import { describe, expect, it } from "vitest";
import { getMenuIndexForTripDay, getRepeats } from "@/src/app/utils/repeat";

describe("getRepeats", () => {
  it("returns equal repeats for 3 menus and 3 days", () => {
    expect(getRepeats(3, 3)).toEqual([1, 1, 1]);
  });

  it("returns 2-1 split for 2 menus and 3 days", () => {
    expect(getRepeats(3, 2)).toEqual([2, 1]);
  });

  it("returns 5 repeats for 1 menu and 5 days", () => {
    expect(getRepeats(5, 1)).toEqual([5]);
  });

  it("treats zero pattern length as 1", () => {
    expect(getRepeats(4, 0)).toEqual([4]);
  });
});

describe("getMenuIndexForTripDay", () => {
  it("cycles through menus", () => {
    expect(getMenuIndexForTripDay(0, 3)).toBe(0);
    expect(getMenuIndexForTripDay(1, 3)).toBe(1);
    expect(getMenuIndexForTripDay(2, 3)).toBe(2);
    expect(getMenuIndexForTripDay(3, 3)).toBe(0);
  });

  it("treats zero pattern length as 1", () => {
    expect(getMenuIndexForTripDay(4, 0)).toBe(0);
  });
});
