declare function n(): number;
declare function s(): string;
declare function pair(): LuaTuple<[number, number]>;
declare function list(): Array<number>;
declare function get(): { a: number; b?: number; c: [number, number]; d: { e?: number } };
declare const o: { a: number; b?: number; c: [number, number]; d: { e?: number }; [k: string]: unknown };
declare const arr: Array<number>;
declare const pts: Array<{ x: number; y?: number; t: [number, number | undefined] }>;
declare const mp: Map<string, { v: number; w?: number }>;
declare let i: number;
declare let j: number;
declare let k: number | undefined;
declare let str: string;
export function writes() {
    [arr[i++], arr[i++]] = [i++, i++];
    [arr[i], i] = [i, arr[i]];
    [i, j] = [j, i];
    [i, j] = [i++, j++];
    [i = n(), j = i] = [k, k] as unknown as [number | undefined, number | undefined];
    [i = i++, j = (i += 1)] = [k, k] as [number | undefined, number | undefined];
    [i, [j, arr[i++]]] = [n(), [i, i++]];
    [i, [j]] = [n(), list()];
    [i, { a: j }] = [n(), get()];
    [arr[n()], o.a] = pair();
    [arr[i++], o.a = i++] = pair() as unknown as LuaTuple<[number, number | undefined]>;
    [get().a, list()[n()]] = [1, 2];
    [get().a, list()[n()]] = pair();
    [get().a, list()[n()]] = list();
    [[i], [j]] = [[1], [2]];
    [[i = 3] = [4]] = [[k]] as [[number | undefined] | undefined];
    ({ a: i, b: j = i++ } = o);
    ({ a: arr[i++], b: arr[i++] = i++ } = get());
    ({ [s()]: i, [str]: j } = o as unknown as { [k: string]: number });
    ({ a: i, c: [j, arr[i]], d: { e: k = n() } } = get());
    ({ a: i } = { a: i + 1 });
    ({ a: i, b: j } = { a: j, b: i });
    [i] = [j] = [n()];
    [i] = [j] = list();
    [i, j] = list(), i++;
    n() > 1 && ([i, j] = [j, i]);
    n() > 1 ? ([i, j] = [j, i]) : ({ a: i } = o);
    const x = [i, ([i, j] = [j, i]), i];
    const y = [i, ({ a: i } = o), i];
    const z = ([i, j] = [j, i])[0] + i;
    return [x, y, z];
}
export function binds() {
    const { a, b = a, c: [c0, c1 = c0], d: { e = n() } } = get();
    const { a: a2 = i++, b: b2 = i++ } = get() as { a?: number; b?: number };
    const [p = i++, q = p] = list() as Array<number | undefined>;
    const [r = i++, t = r] = [k, k];
    const { [str]: v, [`${i++}x`]: w } = o as unknown as { [k: string]: number };
    return [a, b, c0, c1, e, a2, b2, p, q, r, t, v, w];
}
export function heads() {
    for (const { x, y = x, t: [t0, t1 = t0] } of pts) print(x, y, t0, t1);
    for ({ x: i, y: j = i++ } of pts) print(i, j);
    for ({ x: arr[i++], t: [o.a] } of pts) print(i);
    for (const [key, { v, w = v }] of mp) print(key, v, w);
    for ([str, { v: i, w: j = i++ }] of mp) print(str, i, j);
    for (arr[i++] of list()) print(i);
    for ({ a: o.a } of [get(), get()]) print(o.a);
    for (let [a, b] = [0, 1]; a < b; [a, b] = [b, a + b]) print(a, b);
    for (let { x, y } = { x: 0, y: 9 }; x < y; x++, y--) print(x, y);
    for (let [a, b] = pair(); a < 3; a++) { const f = () => a + b; f(); }
    for (let [a] = [0]; a < 3; a++) { a += 1; print(() => a); }
}
export function params({ a, b = i++ }: { a: number; b?: number }, [x, y = x]: [number, number | undefined], { c: [z] } = get(), [q] = [i++]) {
    return [a, b, x, y, z, q];
}
export const lam = ([a, b]: [number, number], { c } = { c: a }) => a + b + c;
export const [m1, m2] = [n(), n()];
export const { a: m3, b: m4 = m3 } = get();
export let [m5, { a: m6 }] = [n(), get()];
[m5] = [m6];
