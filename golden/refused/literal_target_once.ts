// What an object literal is asked to be: the text shows which members of the union were left.
type Shape = { kind: "a"; use: (value: number) => void } | { kind: "b"; use: (value: string) => void };
type Wide<T> = { on: true; held: T; tell: (it: T) => void } | { on?: false; tell?: (it: boolean) => void };
declare function over(how: (kind: "a") => Shape, count: number): number;
declare function over(how: (kind: "b") => Shape, text: string): string;
declare function made<T>(value: T, all: { one: Wide<T>; two: Wide<T> }): T;
declare function build<const B extends Record<string, Shape | Wide<number>>>(all: B & { [K in keyof B]: Shape }): B;
declare function chain<A, B>(from: () => A, to: (a: A) => B, last: (b: B) => Shape): [A, B];
declare const kind: Shape["kind"];
// ---
over((k) => ({ kind: k, use: (v) => { const x: 0 = v; } }), "x");
over((k) => ({ kind: k, use: (v) => { const x: 0 = v; } }), 1); over((k) => ({ kind: k, use: (v) => { const x: 0 = v; } }), true);
over((k) => ({ kind: "b", use: (v) => { const x: 0 = v; } }), 1);
made(4, { one: { on: true, held: 5, tell: (it) => { const x: "" = it; } }, two: { tell: (it) => { const x: "" = it; } } });
made("t", { one: { on: true, held: 5, tell: (it) => { const x: 0 = it; } }, two: { on: true, tell: (it) => { const x: 0 = it; } } });
build({ one: { kind: "a", use: (v) => { const x: "" = v; } }, two: { kind: "b", use: (v) => { const x: 0 = v; } } }); // differs: `v` is an implicit `any` there, and here it has a type
build({ one: { kind: "a", use: (v) => {}, more: 1 }, two: { on: true, held: 1, tell: (it) => { const x: "" = it; } } }); // differs: `v` is an implicit `any` there, and here it has a type
chain(() => "a" as const, (a) => a, (b) => ({ kind: b, use: (v) => { const x: "" = v; } }));
chain(() => "b" as const, (a) => ({ a }), (b) => ({ kind: b.a, use: (v) => { const x: 0 = v; } }));
const one: Shape = { kind, use: (v) => { const x: 0 = v; } };
for (const k of ["a", "b"] as const) { const s: Shape = { kind: k, use: (v) => { const x: 0 = v; } }; }
let k: Shape["kind"] = "a"; while (kind === "a") { const s: Shape = { kind: k, use: (v) => { const x: 0 = v; } }; k = s.kind === "a" ? "b" : "a"; } // differs: 2322 there, as `k` can be both and `v` is a number; here `v` is an implicit `any`
