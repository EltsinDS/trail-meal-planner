import { describe, expect, it } from "vitest";
import { clonePresetToCustom, englishPreset, examplePreset, sampleFor } from "./examplePreset";
import { en, ru } from "@/src/app/messages";

describe("language selection", () => {
  it("uses the same portions, ids and meal order for both samples", () => {
    const units = new Map([["кг", "kg"], ["пак", "pack"], ["бан", "can"]]);
    expect(englishPreset.menus).toHaveLength(examplePreset.menus.length);
    examplePreset.menus.forEach((day, i) => {
      for (const meal of ["breakfast", "lunch", "dinner"] as const) {
        const translated = englishPreset.menus[i][meal];
        expect(translated).toHaveLength(day[meal].length);
        day[meal].forEach(({ id, perPerson, unit }, j) => {
          expect(translated[j]).toMatchObject({ id, perPerson, unit: units.get(unit!) });
          expect(translated[j].name).toMatch(/^[a-z -]+$/i);
        });
      }
    });
  });

  it("creates independent copies without rewriting a saved plan", () => {
    const input = { name: "Озеро", slug: "lake", people: 2, days: 3 };
    const plan = clonePresetToCustom(input);
    const copy = clonePresetToCustom(input, "en");
    expect(copy.menus[0].breakfast[0].name).toBe("Rice porridge");
    copy.menus[0].breakfast[0].name = "Oats";
    expect(sampleFor("en").menus[0].breakfast[0].name).toBe("Rice porridge");
    expect(plan.menus[0].breakfast[0]).toMatchObject({ name: "Каша рисовая", unit: "кг" });
    expect(copy.name).toBe(input.name);
  });

  it("labels single-person and multi-day trips", () => {
    expect(en.peopleShort(1)).toBe("person");
    expect(en.peopleShort(3)).toBe("people");
    expect(en.daysShort(1)).toBe("day");
    expect(en.daysShort(2)).toBe("days");
    expect(ru.daysShort(2)).toBe("дн.");
  });
});
