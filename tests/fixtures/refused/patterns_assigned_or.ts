// What stands right of `??` and `||` goes by the left there, not by the pattern that takes the whole apart.
interface O { n: number; s?: string; xs: number[]; m(x: number): number }
interface P { n: number; m(x: string): number }
declare function mo(): O | undefined;
declare function mp(): P | undefined;
declare const cond: boolean, anything: any;
declare const given: { a?: { n: number } }, listed: [{ n: number }?];
let n: number, k: "a" | "b", rest: object, f: (x: string) => number, held: (n: number) => void;
export { n, k, rest, f, held };
// ---
({ n: n } = mo() ?? { n: 1, xs: [1], m(_k) { return 5 } });
({ n } = mo() || { n: 1, xs: [1], m(_k) { return 5 } });
({ n } = (mo() ?? { n: 1, xs: [1], m(_k) { return 5 } }));
({ n } = mo() ?? mo() ?? { n: 1, xs: [1], m(_k) { return 5 } });
({ n } = cond ? mo()! : mo() ?? { n: 1, xs: [1], m(_k) { return 5 } });
({ n } = cond && mo() || { n: 1, xs: [1], m(_k) { return 5 } });
({ n } = mo()! && (mo() ?? { n: 1, xs: [1], m(_k) { return 5 } }));
const { n: a } = mo()! && (mo() ?? { n: 1, xs: [1], m(_k) { return 5 } });
({ a: { n } } = { a: mo() } ?? { a: mo()! });
({ a: { n } = mo() ?? { n: 1, xs: [], m(x) { return x } } } = given);
[{ n } = mo() ?? { n: 1, xs: [], m(x) { return x } }] = listed;
({} = mo() ?? { n: 1, xs: [], m(x) { return x } });
({ ["n"]: n } = mo() ?? { n: 1, xs: [], m(x) { return x } });
({ n } = cond ? mo()! : { n: 1, xs: [1], m(_k) { return 5 } });
({ n } = { n: 1, xs: [1] });
({ n } = mo()! && { n: 1, xs: [1], m(_k: number) { return 5 } });
({ n } = mo() ?? { n: 1, xs: [1], m(_k) { return _k.size() } });
({ n } = mo() ?? { n: "a", xs: [1], q: 2, m(_k) { return 5 } });
({ n, ...rest } = mo() ?? { n: 1, xs: [1], m(x) { return x } });
({ k, held } = anything ?? { k: "a", held: n => {}, z: 1 });
({ n } = mo() ?? (mp() ?? { n: 1, m(x) { return x.size() } }));
({ n } = mo() ?? mp() ?? { n: 1, m(x) { return x } });
const { n: b } = mo() ?? (mp() ?? { n: 1, m(x) { return x.size() } });
const all: string = ({ n } = mo() ?? { n: 1, xs: [1], m(_k) { return 5 } });
[n, f] = [1, (x: string) => 1] ?? [1, x => x.size()];
[n] = mo()?.xs ?? [1, x => x];
