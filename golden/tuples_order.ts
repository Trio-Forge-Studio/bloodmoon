declare function pair(): LuaTuple<[number, string]>;
declare function nums(): LuaTuple<Array<number>>;
declare const obj: { m(): LuaTuple<[number, string]>; g?: () => LuaTuple<[number, string]>; n: number };
declare let i: number;
declare const tup: [string, number];
declare const its: Array<IterableFunction<LuaTuple<[number, string]>>>;
export function macros(arr: Array<number>, s: Set<number>, m: Map<string, number>) {
    m.set(...tup);
    m.set(...tup);
    arr.insert(...([0, 1] as [number, number]));
    typeIs(...([1, "string"] as [unknown, "string"]));
    return [m.set(...tup), "abc".sub(...([1, 2] as [number, number]))];
}
export function order() {
    const a = [i, pair()[1], i++, pair()[i++]];
    const b = pair()[(i += 1)];
    const c = obj.m()[1] + obj.m()[1];
    const d = [pair()[0], pair()];
    const e = obj.g?.();
    const f = obj.g?.()[1];
    const g = (pair())[0];
    const h = (pair() as LuaTuple<[number, string]>)[1];
    const k = pair() as [number, string];
    const l = pair()!;
    const m = (pair() as [number, string])[1];
    const [n] = (pair());
    const [o] = pair() as [number, string];
    const [[p]] = [pair()];
    const q = pair()[0] === 1 ? pair() : [1];
    const r = pair() || i;
    const { size } = { size: pair() };
    const t = `${pair()[0]}${i++}`;
    return [a, b, c, d, e, f, g, h, k, l, m, n, o, p, q, r, size, t];
}
export function hoisted() {
    const get = () => x + 1;
    const [x, y] = pair() as unknown as LuaTuple<[number, number]>;
    return [get, y];
}
export function casesOf(v: number) {
    switch (v) {
        case 1:
            const [x] = pair();
        case 2:
            print(x!);
    }
}
export let ex = 1;
export let [ey, ez] = pair();
[ex] = nums();
[ex, ey] = pair() as unknown as LuaTuple<[number, number]>;
export function spreads() {
    print(...nums(), );
    print(1, ...[...nums(), ...pair()]);
    const j = [...its[0], ...nums(), 1, ...its[1]];
    print(...its[0]);
    return j;
}
export function ret1() { return (pair()); }
export function ret2() { return pair() as [number, string]; }
export function ret3() { return pair() as unknown as LuaTuple<[number]>; }
export function ret4() { const t = pair(); return t; }
export function ret5() { return [...pair()] as unknown as LuaTuple<[number]>; }
export function ret6(q?: LuaTuple<[number]>): LuaTuple<[number]> | undefined { return q; }
export function ret7(): LuaTuple<[number]> | undefined { return i > 1 ? nums() as never : undefined; }
export function ret8(): LuaTuple<[]> { return $tuple(); }
export function ret9() { return $tuple(pair(), pair()[1], i++, pair()); }
export function ret10() { return $tuple(...pair()); }
export const ret11 = () => (pair());
export const ret12 = () => ret4() as LuaTuple<[number, string]>;
export function gen<T extends LuaTuple<[number, string]>>(t: T, f: () => T) { const q = f(); const w = f()[1]; print(f()); return t; }
export function cb(f: (...a: Array<never>) => LuaTuple<[number]>) { return f; }
cb(() => $tuple(1));
for (let [a, b] = pair(); a < 10; a++) print(a, b);
for (let k = pair()[0]; k < 10; k += pair()[0]) print(k);
while (pair()[0]) { break; }
if (pair()) print(1);
if (pair()[1]) print(1);
print(!pair(), typeIs(pair()[0], "number"), pair() === undefined);
