export function formatQuantity(value: number) {
  if (!Number.isFinite(value)) return "0";
  return Number(value.toFixed(3)).toString();
}

export function formatQuantityWithUnit(value: number, unit?: string) {
  const quantity = formatQuantity(value);
  const trimmedUnit = unit?.trim();
  return trimmedUnit ? `${quantity} ${trimmedUnit}` : quantity;
}
