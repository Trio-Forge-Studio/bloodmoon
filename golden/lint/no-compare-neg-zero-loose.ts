// rules: no-compare-neg-zero
declare const x: number;
declare const big: bigint;
export const all = [x == -0, x != -0, big === -0n, big == -0n];
