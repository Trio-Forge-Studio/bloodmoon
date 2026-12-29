// The properties of what `f<string>` makes stand where they are declared, also those from the second base of an interface.
interface Base { <T>(x: T): T }
interface First { z: 1; y: 2 }
// ---
interface Jump extends Base, First { kind: "jump" }⏎declare const f: Jump;⏎const n: never = f<string>;
interface Jump extends Base, First, Late { kind: "jump" }⏎interface Late { a: 3 }⏎declare const f: Jump;⏎const n: never = f<string>;
interface Maker extends First { new <T>(x: T): { t: T }; kind: 1 }⏎declare const f: Maker;⏎const n: never = f<string>;
declare class Up { static z: 1; static y: 2 }⏎declare class Down<T> extends Up { constructor(x: T); static kind: 1 }⏎const n: never = Down<string>;
interface Jump extends Base, First { kind: "jump" }⏎declare const f: Jump;⏎declare function g<U>(u: U): typeof f<U>;⏎const n: never = g("a");
