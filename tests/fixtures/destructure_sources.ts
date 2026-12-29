declare const m: Map<string, number>;
declare const s: Set<string>;
declare const f: IterableFunction<number>;
declare function gen(): Generator<number>;
let a = 0, b = 0, c = "", d = "";
let u: number | undefined;
export function binds() {
    const [[k, v], [k2]] = m;
    const [x, , y = "z"] = s;
    const [p, , q] = f;
    const [g, , h] = gen();
    const [ch, , ch2] = "hello";
    return [k, v, k2, x, y, p, q, g, h, ch, ch2];
}
export function assigns() {
    [[c, a], [d]] = m;
    [c, , d] = s;
    [c = "q"] = s;
    [a, , b] = f;
    [a, , b] = gen();
    [c, , d] = "hello";
}
export function loops(o: { x: number }, list: Array<[number, string]>, objs: Array<{ x: number; y?: number }>) {
    for ([a, c] of list) print(a, c);
    for ([o.x, c] of list) print(a, c);
    for ({ x: a, y: b = 3 } of objs) print(a, b);
    for ([c, a] of m) print(a, c);
    for ([c, o.x] of m) print(a, c);
    for ([, a] of m) print(a);
    for (o.x of f) print(o.x);
    for (a of f) print(a);
    for (c of s) print(c);
    for (c of "abc") print(c);
    for (a of gen()) print(a);
    for (const [k, v] of m) print(k, v);
    for (const [k = "a", v] of m) print(k, v);
}
export function nested(mm: Map<string, [number, { z: number }]>) {
    for (const [k, [n, { z }]] of mm) print(k, n, z);
    for ([c, [a, { z: b }]] of mm) print(a, b, c);
    for ([c, [a, { z: b = 4 }] = [1, { z: 3 }]] of mm) print(a, b, c);
}
