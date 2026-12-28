import { expect, test } from "vitest";
import { pdfFormat } from "./pdfLocale";

test("language does not convert or translate a user unit", () => {
  const en = pdfFormat("en", "en-GB");
  expect(en.quantity(1.2354, " кг ")).toBe("1.235 кг");
  expect(en.trip(1, 1)).toContain("1 person · 1 day");
  expect(en.trip(3, 5)).toContain("3 people · 5 days");
  expect(en.quantity(300, "г")).toBe("300 г");
});
test("locale controls decimals independently of the headings", () => {
  const format = pdfFormat("en", "ru-RU");
  expect(format.heading).toBe("Shopping list");
  expect(format.quantity(0.125)).toBe("0,125");
  expect(pdfFormat("ru", "ru-RU").heading).toBe("Общий итог закупки");
});
