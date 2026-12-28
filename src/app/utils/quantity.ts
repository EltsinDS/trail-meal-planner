// Quantities have one decimal separator and no grouping separators.
export function normalizeDecimal(value: string) {
  return /^\d*,\d*$/.test(value) ? value.replace(",", ".") : value;
}

export function readQuantity(value: string | number): number | undefined {
  if (value === "") return 0;
  if (typeof value === "string" && !/^(?:\d+[.,]?\d*|[.,]\d+)$/.test(value)) return undefined;
  const quantity = typeof value === "number" ? value : Number(normalizeDecimal(value));
  return Number.isFinite(quantity) && quantity >= 0 ? quantity : undefined;
}
