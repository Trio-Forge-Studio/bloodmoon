// Properties of objects whose names are only known when the program runs.
const some = "a" as string;
const count = 1 as number;
const lit = "lit";
const sy = "s" as unknown as symbol;
declare const N: { k: string; n: number };
let uu = "u" as string | number;
export const a1 = { [some]: 1, [count]: "x", [lit]: true, plain: 2 };
export const a2 = { plain: 2, [some]: 1 };
export const a3 = { [some]: 1, ["a" + "b"]: 2 };
export const a4 = { [N.k]: 1, [N.n]: 2 };
export const a6 = { [some]: 1 } as const;
export const a5 = { [some]() { return 1; }, [N.k]: () => 1 };
export const a7 = { ...a2, z: 1 };
export const a8 = { [some]: 1, [some]: "x" };
export const a9 = { [some]: { [count]: 1 } };
export const b1 = { [uu]: 1 };
export const b2 = { [sy]: 1 };
export function f() { const inner = "x" as string; return { [inner]: 1, [some]: 2 }; }
export function g(p: string) { return { [p]: 1 }; }
export function h<T extends string>(p: T) { return { [p]: 1 }; }
export const b3 = [{ [some]: 1 }, { [some]: "x" }];
export let b5 = { [some]: undefined, [N.k]: null };
export const b7 = { [(some)]: 1 };
export const b8 = { [`${some}`]: 1, [`t${some}`]: 1 };
export const b9 = { a: 1, [count]: 2, 3: "x" };
export const d1 = { ...a2 };
export const d2 = { ...a2, ...{ [count]: 1 } };
export const d3 = { [some]: 1, ...{ b: 1 } };
export const d4 = { b: 1, ...a2 };
export const d5 = { [some]: 1, ["b"]: 2 };
export const d6 = { [some]: 1, c: 2, [sy]: "x", [count]: true };
export function id<T>(x: T): T { return x; }
export const d8 = id({ [some]: 1 });
export const d9 = [{ [some]: 1 }, { b: 2 }];
export const e1 = { [some]: [] as number[], [N.k]: () => ({ [some]: 1 }) };
export const e2 = { [sy]() { return 1; } };
export let e3 = { [some]: 1 as const, [count]: "a" as const };
export const e4 = ({ [some]: 1 }) as { [x: string]: number };
enum En { A, B }
declare const en: En;
export const e5 = { [en]: 1 };
export const e6 = { [En.A]: 1, [some]: 2 };
export const { ...e7 } = a2;
export function k<T>(v: T) { return { [some]: v }; }
export const e8 = k(1);
let v = "q" as string;
export const p1 = (p: string) => ({ [p]: 1 });
export const p2 = function (p: string) { return { [p]: 1 }; };
export const p3 = { m(p: string) { return { [p]: 1 }; }, n: (p: string) => ({ [p]: 1 }) };
export class P { m(p: string) { return { [p]: 1 }; } f = (p: string) => ({ [p]: 1 }); constructor(p: string) { } get g() { const q = "" as string; return { [q]: 1 }; } }
export function p4(p: string) { return (q: string) => ({ [q]: 1, [p]: 2 }); }
export function p5(p: string) { return (q: string) => ({ [q]: 1 }); }
export function p6(p: string) { return (q: string) => ({ [p]: 1 }); }
export const i7 = { [v]: 1 };
export function p7() { for (const k of ["a"]) { return { [k]: 1 }; } return undefined; }
export const p8 = [["a"]].map(([z]) => ({ [z]: 1 }));
export function p9({ z }: { z: string }) { return { [z]: 1 }; }
export function p10(o: { z: string }) { return { [o.z]: 1 }; }
namespace Inner { const inside = "" as string; export const outside = "" as string; export const a = { [inside]: 1, }; export const b = { [outside]: 1 }; export const c = { [v]: 1 }; }
export const n1 = Inner.a, n2 = Inner.b, n3 = Inner.c;
export const c1 = {
    /** a doc */
    [v]: 1, /** behind */
    // plain
    /** another */
    [count]: 2, /** last */
};
export const c2 = {
    /** own */ [ /** in */ v /** out */ ] /** after */ : 1 /** end */
};
export const m1 = { [v](a: string): number { return 1; }, [count]<T>(x: T, ...r: T[]) { return x; } };
export const t1 = [{ [v]: 1 }] as const;
export const o1 = { [v]: undefined as string | undefined, [lit]: 1 };
