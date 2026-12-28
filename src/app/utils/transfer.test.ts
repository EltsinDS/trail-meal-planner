import { expect, test } from "vitest";
import { clonePresetToCustom } from "@/src/presets/examplePreset";
import { exportPlans, importPlans } from "./transfer";

const plan = clonePresetToCustom({ name: "Trip", slug: "trip", days: 7, people: 3 });

test("JSON preserves menus, IDs and quantities and never replaces an existing plan", async () => {
  const text = await exportPlans([plan, plan]).text();
  const result = importPlans(text, [plan]);
  expect(result).toEqual([{ ...plan, slug: "trip-2" }, { ...plan, slug: "trip-3" }, plan]);
});

test("rejects malformed, unsupported and partially invalid files as a whole", () => {
  expect(() => importPlans("invalid", [])).toThrow();
  expect(() => importPlans('{"version":2,"layouts":[]}', [])).toThrow();
  for (const invalid of [{ days: 0 }, { people: -1 }, { menus: [] }, { patternLength: 99 }]) {
    expect(() => importPlans(JSON.stringify({version: 1, layouts: [plan, {...plan,...invalid}]}), [])).toThrow();
  }
});
