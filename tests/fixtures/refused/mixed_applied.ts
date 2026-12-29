// What `f<string>` makes of each member of a union: sorted by where the member itself is declared, not by where its signature is from.
interface Base { <T>(x: T): T }
interface Maker { new <T>(x: T): { t: T } }
type Fn = <T>(x: T) => T;
declare const yes: boolean;
// ---
interface Walk extends Base { kind: "walk" }⏎interface Jump extends Base { kind: "jump" }⏎declare const f: Walk | Jump;⏎const x = f<string>; x.nope;
interface Jump extends Base { kind: "jump" }⏎interface Walk extends Base { kind: "walk" }⏎declare const f: Walk | Jump;⏎const x = f<string>; x.nope;
interface Walk extends Base { kind: "walk" }⏎interface Jump extends Base { kind: "jump" }⏎declare const last: Jump;⏎declare const f: Jump | Walk;⏎const x = f<string>; x.nope;
interface Walk extends Maker { kind: "walk" }⏎interface Jump extends Maker { kind: "jump" }⏎declare const f: Walk | Jump;⏎const x = f<string>; x.nope;
interface Walk extends Late { kind: "walk" }⏎interface Jump extends Early { kind: "jump" }⏎interface Early { <T>(x: T): T }⏎interface Late { <T>(x: T): T }⏎declare const f: Walk | Jump;⏎const x = f<string>; x.nope;
type Walk = Fn & { kind: "walk" };⏎type Jump = Fn & { kind: "jump" };⏎declare const f: Walk | Jump;⏎const x = f<string>; x.nope;
type Jump = Fn & { kind: "jump" };⏎type Walk = Fn & { kind: "walk" };⏎declare const last: Walk;⏎declare const f: Walk | Jump;⏎const x = f<string>; x.nope;
interface Walk { (x: string): void; kind: "walk" }⏎interface Jump { (x: number): void; kind: "jump" }⏎declare const f: Walk | Jump | Fn;⏎const x = f<string>; x.nope;
interface Jump { (x: number): void; kind: "jump" }⏎interface Walk { (x: string): void; kind: "walk" }⏎declare const f: Walk | Jump | Fn;⏎const x = f<string>; x.nope;
interface Of<K> { <T>(x: T): T; kind: K }⏎interface Walk extends Of<"walk"> {}⏎interface Jump extends Of<"jump"> {}⏎declare const f: Walk | Jump;⏎const x = f<string>; x.nope;
interface Of<K> { <T>(x: T): T; kind: K }⏎declare const last: Of<"walk">;⏎declare const f: Of<"walk"> | Of<"jump">;⏎const x = f<string>; x.nope;
interface Walk extends Base { kind: "walk" }⏎interface Jump extends Base { kind: "jump" }⏎type A = Walk;⏎type Either = Jump | A;⏎declare const f: Either;⏎const x = f<string>; x.nope;
type Walk = { <T>(x: T): T; kind: "walk" };⏎type Jump = { <T>(x: T): T; kind: "jump" };⏎declare const f: Walk | Jump;⏎const x = f<string>; x.nope;
interface Walk extends Base { kind: "walk" }⏎interface Jump extends Base { kind: "jump" }⏎declare const f: Walk | Jump;⏎const x = yes ? f<string> : f<number>; x.nope;
interface Walk extends Base { kind: "walk" }⏎interface Jump extends Base { kind: "jump" }⏎declare const f: Walk | Jump;⏎declare function g<U>(u: U): typeof f<U>;⏎const x = g("a"); x.nope;
interface Walk extends Base { kind: "walk" }⏎interface Jump extends Base { kind: "jump" }⏎declare const f: Walk | Jump;⏎declare function g<U>(u: U): typeof f<U>;⏎declare const s: string; declare const n: number;⏎const x = yes ? g(s) : g(n); x.nope;
interface Walk extends Base { kind: "walk" }⏎interface Jump extends Base { kind: "jump" }⏎declare const f: Walk | Jump;⏎type X = typeof f<string>;⏎declare const x: X | undefined; x!.nope;
declare class Walk<T> { constructor(x: T); w: T }⏎declare class Jump<T> { constructor(x: T); j: T }⏎declare const f: typeof Walk | typeof Jump;⏎const x = f<string>; x.nope;
interface Walk extends Base { kind: "walk" }⏎interface Jump extends Base { kind: "jump" }⏎declare const f: Walk | Jump;⏎const x = [f<string>, f]; x[0].nope;
