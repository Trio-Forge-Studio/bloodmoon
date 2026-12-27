// How errors name what may be missing after `typeof` in a type, the type in `x is T`, and `new.target` before `??`.
export {};
interface Deep { a?: { b: { c: number }; n: null | { d: 1 } }; u: unknown }
declare const foo: Deep; declare const maybe: Deep | undefined; declare const none: Deep | null; declare const both: Deep | null | undefined; declare const what: unknown; declare const empty: undefined; declare const nothing: void;
declare const a_name_that_is_long_enough_for_typescript_to_give_up_on_saying_all_of_it: Deep;
interface Say { is(x: unknown): x is { a: 1 }; made(x: unknown): asserts x is { b: { c: string } } }
// ---
type C = typeof foo.a.b;
type C = typeof foo.a.b.c;
type C = typeof foo.a.n.d;
type C = typeof maybe.a;
type C = typeof none.a;
type C = typeof both.a;
type C = typeof maybe.a.b;
type C = typeof foo.u.x;
type C = typeof what.x;
type C = typeof empty.x;
type C = typeof nothing.x;
type C = typeof undefined.x;
type C = (typeof foo.a & {})["b"]; const c: C = { c: "" };
type C = typeof foo.a; const c: C = 1;
if (foo.a) { type C = typeof foo.a.b.c; const c: C = ""; }
if (foo.a && foo.a.n) { type C = typeof foo.a.n.d; const c: C = 2; }
let c: typeof foo.a.b; foo.a.b;
foo.a.b; foo.u.x; maybe.a; what.x; both.a;
foo?.a.b; maybe?.a.b;
class K { a?: { b: 1 }; m() { let x: typeof this.a.b; } }
class K { a?: { b: 1 }; m() { let x: typeof this.a; x = 2; } }
a_name_that_is_long_enough_for_typescript_to_give_up_on_saying_all_of_it.a.b;
const o = { a_name_that_is_long_enough_for_typescript: foo }; o.a_name_that_is_long_enough_for_typescript.a.b; o.a_name_that_is_long_enough_for_typescript.u.x;
const p = { a_name_that_is_long_enough_for_typescript: { a_name_that_is_long_enough_for_typescript_too: { and_a_third_one: foo } } }; p.a_name_that_is_long_enough_for_typescript.a_name_that_is_long_enough_for_typescript_too.and_a_third_one.a.b;
const p = { a_name_that_is_long_enough_for_typescript: { a_name_that_is_long_enough_for_typescript_too: { and_a_third_one: foo } } }; p.a_name_that_is_long_enough_for_typescript.a_name_that_is_long_enough_for_typescript_too.and_a_third_one.u.x;
class A { m(): this is { a: 1 } { return true; } } class B extends A { m() {} }
class A { m(x: unknown): x is { a: 1 } { return true; } } class B extends A { m(x: unknown): boolean { return true; } }
declare let g: (x: unknown) => x is { a: 1; b: { c: string } }; g = (x: unknown) => 1;
declare let g: (x: unknown) => asserts x is { a: 1 }; const n: number = g;
declare let say: Say; const n: number = say.is; const m: number = say.made;
const is = (x: string | { a: 1 }) => typeIs(x, "table"); const n: number = is;
const is = (x: string | { a: 1 } | undefined) => x !== undefined; const n: number = is;
declare let g: { (x: unknown): x is { a: 1 }; new (x: string): { b: 1 } }; const n: number = g;
declare let g: (x: unknown) => x is { a: 1 }; const ok: (x: unknown) => boolean = g; const n: string = ok;
class T { constructor() { const p = new.target ?? 32; } } // differs: roblox-ts crashes on it
function f() { const p = new.target ?? 32; } // differs: roblox-ts crashes on it
class T { constructor() { const p = 1 ?? new.target; } }
class T { constructor() { const p = (new.target) ?? 32; const q = undefined ?? new.target; } }
class T { constructor() { const p = {} ?? 32; } }
class T { constructor() { const p = (undefined ?? new.target) ?? 32; } }
