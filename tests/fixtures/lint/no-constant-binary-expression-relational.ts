// rules: no-constant-binary-expression [{ "checkRelationalComparisons": true }]
declare const n: number;
export const all = [1 < 2, "a" >= "b", -1 > +1, ~1 <= `x`, 1 < n, n > 1, undefined < 1, !1 < 2, `${n}` < 1, true > false, null < 1, (1) < (2), 1 === 2, -n < 1, - -1 < 1, 1 < 2 < 3, (1 as number) < 2];
export function own(undefined: number) { return undefined < 1; }
