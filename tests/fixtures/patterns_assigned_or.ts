// What stands right of `??` and `||` has the type of the left there, also where a pattern is assigned the whole.
interface O { n: number; s?: string; xs: number[]; m(x: number): number }
function mo(on: boolean): O | undefined { return on ? { n: 7, s: "got", xs: [], m(x) { return x; } } : undefined; }
let n: number;
let s: string | undefined;
({ n: n, s: s } = mo(false) ?? { n: 1, xs: [1], m(_k) { return 5; } });
print(n, s);
({ n: n, s: s } = mo(true) || { n: 1, xs: [1], m(_k) { return _k; } });
print(n, s);
const { n: a } = mo(true)! && (mo(false) ?? { n: 3, xs: [], m(k) { return k; } });
print(a);
let taken = ({ n } = mo(false) ?? { n: 4, xs: [2], m(k) { return k + 1; } });
print(n, taken.m(1), taken.xs[0]);
export {};
