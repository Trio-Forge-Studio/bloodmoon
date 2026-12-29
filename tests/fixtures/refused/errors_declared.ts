// Names declared twice, or that a module cannot have.
// ---
export {}; export module M { export let x; } const x = 0; export module M { export {x}; } // differs: a list in a namespace that names what it exports already
export {}; module M { export let x: number; const y = 1; export { y as x }; } namespace N { export const z = 1; export { z }; } // differs: a list in a namespace that names what it exports already
export {}; let require = 0; let exports = 0; { let require = 1; } function f(require: number) {} namespace N { let require = 1; export let exports = 2; } enum E { require }
let require = 0; class exports {} export {}
export {}; function f() {} namespace f { let require = 0; } import require = f; type exports = 1; interface require2 {} declare let exports: number; 
export {}; let y = { get a() { return 0; }, set a(v: number) { }, get a() { return 0; } };
export {}; let y = { get a() { return 0; }, get a() { return 0; } };
export {}; let y = { a: 1, get a() { return 0; } }; let z = { get a() { return 0; }, a: 1 }; let w = { get a() { return 0; }, a() {} }; let v = { set a(x: number) {}, set a(y: number) {} }; // differs: as TypeScript 7.1 judges it
export {}; let y = { get "a"() { return 0; }, a: 1, get a() { return 0; }, set ["a"](x: number) {} }; // differs: the same name in quotes and in brackets
export {}; class C { m() { let t: number; let t = 1; } get x() { let t: number; let t = 1; return 1; } }
export {}; class C { m() { let t: typeof C; let t = C; } }
import {foo as private} from "./1"; import {static} from "./2"; import public from "./3"; import {public as x} from "./4"; private; import * as yield from "./5";
export {}; type Foo; interface Bar {} export type Foo2; export type Bar; export interface Baz {} export type { Baz2 }; 
export {}; const {a: string, b: number} = {a: 1, b: 2}; function f({a: string}): void; function f({a: string}: {a: number}) {} type T = ({a: string}) => void; type U = ({a: b}: {a: number}) => typeof b; declare function g({a: b, c}: {a: number, c: 1}): void; // differs: as TypeScript 7.1 judges it
export {}; class C { static f(t = this) { let t: typeof C; let t = C; t; } m() { const f = (s = this) => { let s = 1; let s: 2; }; } } function f(a = 1) { let a = 1; let a = 2; }
