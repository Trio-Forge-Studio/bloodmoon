export {};
enum Dir { Up = "up", Down = "down" }
enum Num { Z, A, B }
const w1: `u${string}` = Dir.Up; print(w1);
const w2: `${number}` | "up" = Dir.Up; print(w2);
declare const d: Dir; declare const n: Num;
const w3: `${Dir}!` = `${d}!`; print(w3);
if (n) { const z: Num.A | Num.B = n; print(z); } else { const z: Num.Z = n; print(z); }
const e1 = n && "x"; print(e1);
const tup = ["a", "b", "c"] as const; const t1: (typeof tup)[Num.A] = "b"; print(t1, tup[Num.B]);
const o = { [Num.A]: "q", [`k_${Dir.Up}`]: 1 } as const; print(o[Num.A], o[1]);
interface Rec2 { [Dir.Up]: number; [Num.B]?: string } const r: Rec2 = { up: 1 }; print(r[Dir.Up], r[Num.B]);
declare function en<T extends string>(o: { [k: string]: T }): T; const e = en(Dir); print(e);
const eo: object = Dir; print(eo);
type C1 = Dir.Up extends string ? 1 : 0; const c1: C1 = 1; print(c1);
type C2 = "up" extends Dir ? 1 : 0; const c2: C2 = 0; print(c2);
type C3 = 1 extends Num ? 1 : 0; const c3: C3 = 1; print(c3);
type C4 = Num.A extends 1 ? 1 : 0; const c4: C4 = 1; print(c4);
let nn: Num = 1; nn = n + 1; print(nn, -n, n | 1);
let nx = Num.A; nx++; print(nx);
print(d === "up" as string, `${d}`.size(), d.upper());
namespace NS { export enum Q { P = "p" } export type T = `${Q}`; } const q: NS.T = "p"; print(q, NS.Q.P);
type Upper = Uppercase<Dir>; const u2: Upper = "UP"; print(u2);
type Of<T> = T extends `${infer A}p` ? A : 0; const o1: Of<Dir> = "u"; print(o1);
type Lab = { [P in Dir as `on_${P}`]: P }; const l1: Lab = { on_up: Dir.Up, on_down: Dir.Down }; print(l1.on_up);
declare function pick<T extends Dir>(d: T): { [K in T]: number }; print(pick(Dir.Up).up);
declare function values<T>(o: { [k: string]: T }): T[]; const each: Dir[] = values(Dir); print(each);
