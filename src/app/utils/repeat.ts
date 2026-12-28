export function getRepeats(days: number, patternLength: number) {
  const length = Math.max(1, patternLength);
  const full = Math.floor(days / length);
  const rem = days % length;
  return Array.from({ length }, (_, i) => full + (i < rem ? 1 : 0));
}

export function getMenuIndexForTripDay(tripDayIndex0: number, patternLength: number) {
  const length = Math.max(1, patternLength);
  return tripDayIndex0 % length;
}
