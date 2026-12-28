// The property that a type made by the members of an enum lacks is called by its member.
// ---
enum E { A, B } const o: Record<E, string> = { [E.A]: "a" }; print(o); // wording: as TypeScript 7.1 says it
enum E { A = "a", B = "b" } const o: Record<E, string> = { [E.A]: "a" }; print(o); // wording: as TypeScript 7.1 says it
enum E { A = "a", B = "b" } const o: { [K in E]: string } = { [E.A]: "a" }; print(o); // wording: as TypeScript 7.1 says it
enum E { A = "a", B = "b", C = "c" } const o: { [K in E]: string } = { [E.A]: "a" }; print(o); // wording: as TypeScript 7.1 says it
enum E { A = "a", B = "b" } const o: Record<E, string> = { [E.A]: "a", [E.B]: 1 }; print(o);
enum E { A = "a", B = "b" } interface I { [E.A]: string; [E.B]: number } const o: I = { [E.A]: "a" }; print(o); // wording: as TypeScript 7.1 says it
enum E { A = "a", B = "b" } interface I { [E.A]: string; [E.B]: number } const o: I = { [E.A]: "a", [E.B]: "x" }; print(o);
enum E { A = "a", B = "b" } class C { [E.A] = 1; } class D implements Record<E, number> { [E.A] = 1; } print(new C(), new D()); // wording: as TypeScript 7.1 says it
enum E { "x y" = "x y", B = "b-c" } declare const o: Record<E, string>; const p: { a: number } = o; print(p); const q: typeof o = {}; print(q);
enum E { A = "a", B = "b" } declare const o: Pick<Record<E, string>, E.A>; const q: Record<E, string> = o; print(q); // wording: as TypeScript 7.1 says it
namespace N { export enum E { A, B } } const o: Record<N.E, string> = { [N.E.A]: "a" }; print(o); // wording: as TypeScript 7.1 says it
enum E { A, B } const o: Record<E | "z", string> = { [E.A]: "a", z: "" }; print(o); // wording: as TypeScript 7.1 says it
enum E { A } const o: Record<E, string> = {}; print(o); // wording: as TypeScript 7.1 says it
enum E { A = "a", B = "b" } function f<K extends E>(o: { [P in K]: string }) { print(o); } f<E>({ [E.A]: "x" }); // differs: as TypeScript 7.1 judges it
enum E { "x y" = "x y" } const o: Record<E, string> = {}; print(o); // wording: as TypeScript 7.1 says it
enum E { A = "a", B = "b" } interface I { [E.A]: string; [E.B]: number } const o: Required<Partial<I>> = { a: "a" }; print(o);
enum E { A = "a", B = "b" } const o: { [K in E as `x${K}`]: string } = { xa: "a" }; print(o);
enum E { A = "a" } const o: { [K in E]: string } & { z?: number } = {}; print(o); // wording: as TypeScript 7.1 says it
enum E { A = "a" } const o: Record<E, string> & { z: number } = { z: 1 }; print(o); // wording: as TypeScript 7.1 says it
const k = "a"; interface I { [k]: string; ["b"]: number } const o: I = { a: "" }; const p: I = { b: 1 }; print(o, p);
enum E { A = "a", B = "b" } class C implements Record<E, number> { x = 1; } interface I { [E.A]: 1 } class D implements I { } print(C, D);
