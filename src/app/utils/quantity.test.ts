import { describe, expect, it } from "vitest";
import { readQuantity } from "./quantity";

describe("quantity drafts", () => {
  it.each([
    ["0,125", 0.125], ["0.120", 0.12], ["1,250", 1.25], ["0.001", 0.001],
    ["1.0", 1], ["1,", 1], [",5", 0.5], ["", 0], [0, 0], [2 / 6, 2 / 6],
  ] as const)("reads %s on blur", (draft, expected) => {
    expect(readQuantity(draft)).toBe(expected);
  });

  it.each([".", "1,2.3", "-5", "1e10", -1, Infinity, NaN])("rejects %s", draft => {
    expect(readQuantity(draft)).toBeUndefined();
  });
});
