// Parameters whose context takes one of several lists.
type Args = [kind: "a", n: number] | [kind: "b", s: string]; type F = (...a: Args) => void; declare function on(f: F): void; declare function gen<T extends unknown[]>(x: T, f: (...a: T) => void): void; declare const args: Args; declare const bb: boolean;
// ---
const f: F = (kind, v) => { if (kind === "a") { const x: string = v; } };
const f: F = (kind, v) => { v + 1; };
const f: F = (kind, v) => { kind = "a"; if (kind === "a") v + 1; };
const f: F = (kind, v) => { if (typeIs(v, "number")) { const x: "a" = kind; } };
const f: F = (kind, v = 1) => { if (kind === "a") v + 1; };
const f: F = (kind, ...v) => { if (kind === "a") v[0] + 1; };
const f: F = (kind, v: string | number) => { if (kind === "a") v + 1; };
const f: F = (kind) => { if (kind === "a") print(1); };
gen(args, (kind, v) => { v + 1; });
const o: { m: F } = { m(kind, v) { if (kind === "a") v + 1; else v.size(); } };
const f: (x: number, ...a: Args) => void = (x, kind, v) => { if (kind === "a") v + 1; };
const f: F = (k, v) => { const isA = k === "a"; if (isA) v + 1; else v.size(); };
type G = (...a: ["a", number, string] | ["b", string] | ["c"]) => void; const f: G = (k, v, w) => { if (k === "a") { v + 1; w.size(); } else if (k === "b") { v.size(); } else { const z: undefined = v; } }; // wording: the parameters are shown without the undefined of a shorter list
type G = (...a: ["a", number, string] | ["b", string] | ["c"]) => void; const f: G = (k, v, w) => { const z: 1 = v; const y: 1 = w; }; // wording: the parameters are shown without the undefined of a shorter list
type G = (...a: ["a", number, string] | ["b", string] | ["c"]) => void; const f: G = (k, v, w) => { if (k === "b") { const y: 1 = w; } }; // wording: the parameters are shown without the undefined of a shorter list
type G = (...a: [number | undefined, string] | [string, boolean]) => void; const f: G = (x, v) => { if (x === undefined) v.size(); };
type G = (...a: [err: undefined, data: string] | [err: string]) => void; const f: G = (e, d) => { if (e === undefined) print(d.size()); else print(e.size()); }; // wording: the parameters are shown without the undefined of a shorter list
const f: F = ({}, v) => { v + 1; };
