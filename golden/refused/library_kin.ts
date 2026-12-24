// What may be read of and written to types built on those of the library.
interface Shared extends SharedTable { extra: number }
interface List extends Array<number> {}
declare const parts: [number, string];
declare const either: number | string;
// ---
for (const v of {} as Readonly<Set<string>>) print(v);
function f(x: Shared) { delete x.extra; delete x.other; }
function f<P extends SharedTable>(x: P) { delete x.extra; }
function f<P extends ReadonlyArray<number>>(x: P, i: number) { x[0] = 1; x[i] += 1; delete x[0]; }
function f<P extends { readonly [k: string]: number | undefined }>(x: P, k: string) { delete x.extra; delete x[k]; }
function f<P extends { readonly [k: string]: number | undefined }>(x: P, k: string) { x[k] = 1; }
function f<P extends { readonly [k: string]: number | undefined }>(x: P, k: string) { x.extra = 1; }
for (const [a] of parts) print(a);⏎for (const [a] of parts) print(a);⏎const [b] = either;
const [a] = 1;⏎const [b] = 1;
declare const s: Readonly<Set<string>>; const all = [...s]; const n: undefined = all;
interface I extends LuaTuple<[number, string]> {}⏎declare const x: I;⏎const f = async () => x;
interface I extends LuaTuple<[number, string]> {}⏎function f(x?: I) { return x ?? 1; }
type A<X> = X extends Enum.KeyCode ? `${X["Name"]} is` : 1; const a: A<Enum.KeyCode.A> = "B is";
function f<P>(o: { b: 1 } & { [K in keyof P]: string }) { const x: Record<string, unknown> = o; const z: Record<string, number> = o; const w: Record<string, string> = o; }
interface O { a?: number }⏎function f<P extends O>(o: P & { [K in Exclude<keyof P, keyof O>]: never }) { return o as Record<string, unknown>; }
