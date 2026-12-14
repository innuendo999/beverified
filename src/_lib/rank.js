// Shown rank of the entry at index i of a ranking's providers list.
// An entry with `tie: true` in rankings.yml shares the rank of the entry above it (equal score on that
// ranking's methodology, owner 2026-12-14, Fraud Prevention: Quantexa and Nasdaq Verafin both #10).
// JSON-LD ItemList positions stay 1..n.
export function shownRank(list, i) {
  if (i < 0) return 0;
  let j = i;
  while (j > 0 && list[j]?.tie) j--;
  return j + 1;
}
