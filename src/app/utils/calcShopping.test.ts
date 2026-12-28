import { describe, expect, it } from "vitest";
import { calculateShoppingSummary } from "@/src/app/utils/calcShopping";
import { createEmptyMenuDay } from "@/src/app/utils/menu";

function line(name: string, perPerson: number, unit = "кг") {
  return { id: name, name, perPerson, unit };
}

describe("calculateShoppingSummary", () => {
  it("calculates repeats and day mapping for 2 menus and 3 days", () => {
    const summary = calculateShoppingSummary(
      { patternLength: 2, menus: [createEmptyMenuDay(), createEmptyMenuDay()], extraProducts: [] },
      1,
      3,
    );

    expect(summary.repeats).toEqual([2, 1]);
    expect(summary.menuIndexForTripDay).toEqual([0, 1, 0]);
  });

  it("multiplies menu products by people and repeats", () => {
    const menu = createEmptyMenuDay();
    menu.breakfast = [line("Рис", 0.1)];

    const summary = calculateShoppingSummary(
      { patternLength: 1, menus: [menu], extraProducts: [] },
      2,
      2,
    );

    expect(summary.totalsByName).toEqual([{ name: "Рис", total: 0.4, unit: "кг" }]);
  });

  it("does not multiply extra products by days", () => {
    const summary = calculateShoppingSummary(
      {
        patternLength: 1,
        menus: [createEmptyMenuDay()],
        extraProducts: [line("Соль", 2, "уп")],
      },
      3,
      5,
    );

    expect(summary.totalsByName).toEqual([{ name: "Соль", total: 2, unit: "уп" }]);
  });

  it("merges same product names across meals and extras", () => {
    const menu = createEmptyMenuDay();
    menu.breakfast = [line("Чай", 1, "пак")];

    const summary = calculateShoppingSummary(
      {
        patternLength: 1,
        menus: [menu],
        extraProducts: [line("Чай", 2, "пак")],
      },
      1,
      1,
    );

    expect(summary.totalsByName).toEqual([{ name: "Чай", total: 3, unit: "пак" }]);
  });

  it("skips lines with empty names", () => {
    const menu = createEmptyMenuDay();
    menu.lunch = [line("  ", 5)];

    const summary = calculateShoppingSummary(
      { patternLength: 1, menus: [menu], extraProducts: [] },
      1,
      1,
    );

    expect(summary.totalsByName).toEqual([]);
  });
});
