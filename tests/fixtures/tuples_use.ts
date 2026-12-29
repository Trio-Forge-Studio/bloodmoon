declare function pair(): LuaTuple<[number, string]>;
declare function many(...args: Array<unknown>): void;
declare function two(a: number, b: string): void;
declare const obj: { m(): LuaTuple<[number, string]>; f: (this: void) => LuaTuple<[number, string]>; n: number };
declare const maybe: { m(): LuaTuple<[number, string]> } | undefined;
declare const list: Array<number>;
declare let i: number;
export function make(q: boolean): LuaTuple<[number, string]> {
    if (q) return $tuple(1, "a");
    return pair();
}
export function made() { return $tuple(i++, i, "x", ...([i, i] as [number, number])); }
export const arrow = () => $tuple(1, 2);
export const arrow2 = () => pair();
export function pass(t: LuaTuple<[number, string]>): LuaTuple<[number, string]> { return t; }
export function lit(): LuaTuple<[number, string]> { return [1, "a"] as LuaTuple<[number, string]>; }
export function cond(q: boolean): LuaTuple<[number, string]> { return q ? pair() : make(q); }
export function use() {
    pair();
    void pair();
    const whole = pair();
    const [a, b] = pair();
    const [, c] = pair();
    const { 0: d } = pair();
    const e = pair()[0];
    const f = pair()[1];
    const g = pair()[i];
    const h = pair()[i++];
    const [k = 3, [l]] = pair() as unknown as LuaTuple<[number | undefined, [number]]>;
    let x: number, y: string;
    [x, y] = pair();
    [obj.n, y] = pair();
    [x] = obj.m();
    many(...pair());
    many(1, ...pair());
    two(...(pair() as [number, string]));
    many(pair());
    const s = [...pair()];
    const s2 = [0, ...pair(), 1];
    const m1 = obj.m();
    const m2 = obj.f()[1];
    const m3 = obj["m"]();
    const o = { a: pair(), b: pair()[1] };
    const mm = maybe?.m();
    const mn = maybe?.m()[1];
    const n1 = pair().size();
    const idt = identity(pair());
    for (const v of pair()) print(v);
    for (pair(); pair().size() > 1; pair()) { print(1); }
    return [a, b, c, d, e, f, g, h, k, l, x, y, whole, s, s2, m1, m2, m3, o, mm, mn, n1, idt];
}
export function strs(s: string) {
    const [r, n] = s.gsub("a", "b");
    const [first] = s.match("%d+");
    for (const [w] of s.gmatch("%a+")) print(w);
    for (const w of s.gmatch("%a+")) print(w);
    let z: string | number;
    for ([z] of s.gmatch("%a+")) print(z);
    let zz: LuaTuple<Array<string | number>>;
    for (zz of s.gmatch("%a+")) print(zz);
    const all = [...s.gmatch("x")];
    const all2 = [1, 2, ...s.gmatch("x"), 3];
    const [[p1], , [p2]] = s.gmatch("y");
    const bs = s.byte(1, 2);
    const cnt = select("#", 1, 2);
    const [sel] = select(2, 1, 2);
    return [r, n, first, all, all2, p1, p2, bs, cnt, sel, s.gsub("x", "y")[0]];
}
export function iters(it: IterableFunction<LuaTuple<[number, string]>>) {
    for (const v of it) print(v);
    for (const [v, w] of it) print(v, w);
    let q: LuaTuple<[number, string]>;
    for (q of it) print(q);
}
export function tries(): LuaTuple<[number, string]> {
    try { return pair(); } catch { return $tuple(1, "b"); }
}
export function tryv(t: LuaTuple<[number, string]>): LuaTuple<[number, string]> {
    try { return t; } catch {}
    return t;
}
export function pc() {
    const [ok, err] = pcall(() => i + 1);
    const [ok2, v2] = pcall((a: number, b: string) => b, 1, "a");
    if (ok2) { print(v2); }
    return [ok, err, pcall(() => 1)[0]];
}
