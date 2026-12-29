interface Base<T> { tag: T }
type R<T> = T extends { k: unknown } ? 1 : 2;
interface Limited<T extends { k: 1 }> { tag: T }
// ---
interface Own extends Base<R<Own>> { k: 1 }⏎declare const own: Own; const a: 99 = own; const z: 99 = own.tag; // differs: as TypeScript 7.1 judges it
// ---
interface Own extends Base<Own["k"]> { k: 1 }⏎declare const own: Own; const a: 99 = own; const z: 99 = own.tag; // differs: as TypeScript 7.1 judges it
// ---
interface Own extends Base<keyof Own> { k: 1 }⏎declare const own: Own; const a: 99 = own; const z: 99 = own.tag; // differs: as TypeScript 7.1 judges it
// ---
interface Own extends Partial<Own> { k: 1 }⏎declare const own: Own; const a: 99 = own; const z: 99 = own.tag;
// ---
interface Own extends Base<Partial<Own>> { k: 1 }⏎declare const own: Own; const a: 99 = own; const z: 99 = own.tag;
// ---
interface Own extends Limited<Own> { k: 1 }⏎declare const own: Own; const a: 99 = own; const z: 99 = own.tag;
// ---
interface Own extends Base<R<Own[]>> { k: 1 }⏎declare const own: Own; const a: 99 = own; const z: 99 = own.tag;
// ---
interface Own extends Base<Own & { z: 1 }> { k: 1 }⏎declare const own: Own; const a: 99 = own; const z: 99 = own.tag;
// ---
interface Own extends Base<`a${keyof Own}`> { k: 1 }⏎declare const own: Own; const a: 99 = own; const z: 99 = own.tag; // differs: as TypeScript 7.1 judges it
// ---
interface Own extends Base<Two> { k: 1 }⏎interface Two extends Base<R<Own>> { }⏎declare const own: Own; const a: 99 = own; const z: 99 = own.tag;
// ---
interface Own extends Base<R<Two>> { k: 1 }⏎interface Two extends Base<R<Own>> { }⏎declare const own: Own; const a: 99 = own; const z: 99 = own.tag;
// ---
interface Own extends Base<R<Two>> { k: 1 }⏎interface Two extends Own { }⏎declare const own: Own; const a: 99 = own; const z: 99 = own.tag; // differs: Two, which only leads there by name, is not told
// ---
interface Two extends Own { }⏎interface Own extends Base<R<Two>> { k: 1 }⏎declare const own: Own; const a: 99 = own; const z: 99 = own.tag; // differs: Two, which only leads there by name, is not told
// ---
interface Own extends Base<R<Own>> { k: 1 }⏎interface Own { l: 2 }⏎declare const own: Own; const a: 99 = own; const z: 99 = own.tag; // differs: as TypeScript 7.1 judges it
// ---
interface Own extends Base<Exclude<Own, 1>> { k: 1 }⏎declare const own: Own; const a: 99 = own; const z: 99 = own.tag;
// ---
interface Own extends Base<Omit<Own, "k">> { k: 1 }⏎declare const own: Own; const a: 99 = own; const z: 99 = own.tag; // differs: as TypeScript 7.1 judges it
// ---
interface Own extends Base<Own | { k: 2 }> { k: 1 }⏎declare const own: Own; const a: 99 = own; const z: 99 = own.tag;
// ---
interface Own extends Base<{ [K in "x"]: R<Own> }> { k: 1 }⏎declare const own: Own; const a: 99 = own; const z: 99 = own.tag;
// ---
interface Own extends Base<{ [K in keyof Own as "x"]: 1 }> { k: 1 }⏎declare const own: Own; const a: 99 = own; const z: 99 = own.tag; // differs: the key K is not told
// ---
interface Own extends Base<Record<"x", R<Own>>> { k: 1 }⏎declare const own: Own; const a: 99 = own; const z: 99 = own.tag; // differs: as TypeScript 7.1 judges it
// ---
interface Own extends Base<ReturnType<Own>> { (): string; k: 1 }⏎declare const own: Own; const a: 99 = own; const z: 99 = own.tag; // differs: as TypeScript 7.1 judges it
// ---
interface Own extends Base<Own["k"][]> { k: 1 }⏎declare const own: Own; const a: 99 = own; const z: 99 = own.tag; // differs: as TypeScript 7.1 judges it
// ---
interface Own extends Base<(x: Own["k"]) => void> { k: 1 }⏎declare const own: Own; const a: 99 = own; const z: 99 = own.tag;
// ---
interface Own extends Array<Own["k"]> { k: 1 }⏎declare const own: Own; const a: 99 = own; const z: 99 = own.tag;
// ---
interface Own extends Map<string, Own["k"]> { k: 1 }⏎declare const own: Own; const a: 99 = own; const z: 99 = own.tag;
// ---
interface Own extends Pick<Two, "z"> { k: 1 }⏎interface Two extends Pick<Own, "k"> { z: 1 }⏎declare const own: Own; const a: 99 = own; const z: 99 = own.tag; // differs: as TypeScript 7.1 judges it
// ---
interface Own extends Base<typeof held> { k: 1 }⏎declare const held: R<Own>;⏎declare const own: Own; const a: 99 = own; const z: 99 = own.tag; // differs: only `held` is told
// ---
interface Own extends Base<Own extends infer U ? U : 1> { k: 1 }⏎declare const own: Own; const a: 99 = own; const z: 99 = own.tag;
// ---
interface Own extends Base<Own extends Base<infer U> ? U : 1> { k: 1 }⏎declare const own: Own; const a: 99 = own; const z: 99 = own.tag; // differs: as TypeScript 7.1 judges it
// ---
interface Own<T> extends Base<R<Own<T>>> { k: T }⏎declare const own: Own<1>; const a: 99 = own; const z: 99 = own.tag;
// ---
interface Own extends Base<R<Two>> { k: 1 }⏎interface Two extends Base<R<Own>> { }⏎declare const two: Two; const z: 99 = two.tag; // differs: the bases of Two are asked for first here, so it is the one without `tag`
// ---
interface One extends Base<R<Two>> { k: 1 }⏎interface Two extends Base<R<Three>> { k: 1 }⏎interface Three extends Base<R<Two>> { }⏎declare const all: [One, Two, Three]; const x: 97 = all[0].tag; const y: 98 = all[1].tag; const z: 99 = all[2].tag; // differs: as TypeScript 7.1 judges it
// ---
interface Row<T> { [at: number]: string; tag: T }⏎own.tag();⏎declare const own: Own;⏎const early = () => own[1];⏎interface Own extends Row<typeof early> { }
// ---
declare const own: Own; const z: 99 = own.tag;⏎interface Own extends Base<Own["k"]> { k: 1 }
// ---
declare const own: Own; const z: 99 = own.tag;⏎interface Own extends Base<R<Own>> { k: 1 }
// ---
declare const own: Own; own.k; const z: 99 = own.tag;⏎interface Own extends Base<R<Own>> { k: 1 }
// ---
type T = Own; let q: T; const z: keyof T = 99;⏎interface Own extends Base<R<Own>> { k: 1 } // wording: the keys are written out
// ---
declare const own: Own; const z: 99 = own.tag;⏎interface Own extends Base<R<Two>> { k: 1 }⏎interface Two extends Base<R<Own>> { } declare const two: Two; const y: 99 = two.tag;
// ---
declare const own: Own; const z: { tag: 99 } = own;⏎interface Own extends Base<R<Own>> { k: 1 } const y: 99 = own.tag; // differs: as TypeScript 7.1 judges it
// ---
declare const own: Sub; const z: 99 = own.tag;⏎interface Own extends Base<R<Own>> { k: 1 }⏎interface Sub extends Own { } declare const two: Own; const y: 99 = two.tag; // differs: Sub has what Own lost in roblox-ts, and here it has not
// ---
declare const own: Sub; const z: 99 = own.tag;⏎interface Own extends Base<R<Sub>> { k: 1 }⏎interface Sub extends Own { } declare const two: Own; const y: 99 = two.tag; // differs: Sub, which only leads there by name, is not told, and Own is the one without `tag`
// ---
const q: Own = { k: 1 }; declare const own: Own; const y: 99 = own.tag;⏎interface Own extends Base<R<Own>> { k: 1 } // differs: a comparison with Own does not keep its bases here
// ---
interface Up<T> { c?: T }⏎interface Ind extends Up<keyof Ind> { b?: number }⏎declare const i: Ind; const x: 99 = i.c; const y: 99 = i.b; // differs: as TypeScript 7.1 judges it
// ---
type Has<T> = T extends { tag: 1 } ? 1 : 2;⏎interface Up<T> { tag: 1; held: T }⏎interface Ind extends Up<Has<Ind>> { b: 1 }⏎declare const i: Ind; const x: 99 = i.held; const y: 99 = i.b; // differs: as TypeScript 7.1 judges it
// ---
interface Up<T> { c?: T }⏎interface Ind extends Up<Ind["b"]> { b?: number }⏎declare const i: Ind; const x: 99 = i.c; const y: 99 = i.b; // differs: as TypeScript 7.1 judges it
// ---
class Up<T> { c?: T }⏎class Ind extends Up<keyof Ind> { b?: number }⏎declare const i: Ind; const x: 99 = i.c; const y: 99 = i.b;
// ---
interface Up<T> { c?: T }⏎interface Ind extends Up<{ [K in keyof Ind]: 1 }> { b?: number }⏎declare const i: Ind; const x: 99 = i.c; const y: 99 = i.b; // differs: the key K is not told
// ---
interface Up<T> { c?: T }⏎interface Ind extends Up<{ [K in keyof Ind]: Ind[K] }> { b?: number }⏎declare const i: Ind; const x: 99 = i.c; const y: 99 = i.b; // differs: only the key K is told, and Ind keeps its bases
