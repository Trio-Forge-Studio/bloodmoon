// What roblox-ts on TypeScript 5.9.3 takes and TypeScript 7.1.2 refuses.
declare const go: boolean;
// ---
if (go) class A { x = 1; } // missed: comes last in step 5
if (go) class A { x = 1; } else class B { y = 2; } // missed: comes last in step 5
if (go) class A { x = 1; } else enum E { A } // missed: comes last in step 5
if (!go) if (go) class A {} // missed: comes last in step 5
while (go) class A { static s = 1; } // missed: comes last in step 5
do class A { x = 1; } while (go); // missed: comes last in step 5
for (const x of [1, 2]) class A { v = x; } // missed: comes last in step 5
for (let i = 0; i < 2; i++) class A { v = i; } // missed: comes last in step 5
for (const [a, b] of pairs({ x: 1 })) class A { v = b; k = a; } // missed: comes last in step 5
export function f() { if (go) class A { m() { return new A(); } } else print("x"); return 1; } // missed: comes last in step 5
declare namespace app { function foo(): void; } app.foo.bar = (function () { return 1; })(); app.foo(); // missed: comes last in step 5
namespace real { export function foo() {} } real.foo(); real.foo.bar = 1; real.foo.bar = 2; real.foo(); // missed: comes last in step 5
namespace real { export namespace In { export function g() {} } } real.In.g.deep = 1; real.In.g(); // missed: comes last in step 5
namespace deep { export const before = () => In.g(); export namespace In { export function g() {} } In.g(); } deep.In.g.z = 1; deep.In.g(); // missed: comes last in step 5
namespace used { export function foo() {} } const early = () => used.foo(); early(); used.foo.count = 1; // missed: comes last in step 5
namespace plain { export function foo() {} } if (plain.foo) { plain.foo.inner = 1; } plain.foo(); // missed: comes last in step 5
namespace chained { export function foo() {} } let other = 1; other = chained.foo.first = 2; print(other); // missed: comes last in step 5
namespace wrapped { export function foo() {} } (wrapped.foo.first = 2); // missed: comes last in step 5
namespace blocks { export function foo() {} } { blocks.foo.first = 2; blocks.foo(); } // missed: comes last in step 5
const enum Half { Pair = "\uD83D" + "\uDE00" } const same: Half.Pair extends "😀" ? true : false = true; print(same); // missed: comes last in step 5
type Called = { c: (by: number) => void; d?: boolean }; type Kind = { kind?: "y"; e?: unknown }; function both<T extends { d: number } | { e: "x"; d: 1 }>(what: T & (Called | Kind)): T { return what; } const made = both({ kind: "y", d: 1, c: (v) => print(v + 1) }); made.c(1); // missed: comes last in step 5
type Called = { c: (by: number) => void; d?: boolean }; type Kind = { kind?: "y"; e?: unknown }; function both<T extends { d: number } | { e: "x"; d: 1 }>(what: T & (Called | Kind)): T { return what; } const made = both({ d: 1, c: (v) => print(v + 2) }); made.c(1); // missed: comes last in step 5
type Called = { c: (by: number) => void; d?: boolean }; type Kind = { kind?: "y"; e?: unknown }; function both<T extends { d: number } | { e: "x"; d: 1 }>(what: T & (Called | Kind)): T { return what; } function checked<const T extends { d: number } | { e: "x"; d: 1 }>(what: T & (T extends string ? T : Called | Kind)): T { return what; } const made = checked({ kind: "y", d: 1, c: (v) => print(v + 3) }); made.c(1); // missed: comes last in step 5
type Size = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20; type Left<K> = K extends unknown ? { d: number } | { readonly e: "x" | "y"; d: K } : never; type Right<K> = K extends unknown ? { c: (by: number) => void; d?: boolean } | { kind?: "y"; e?: unknown } : never; type Either<B> = B extends string ? B : Right<Size>; function many<const T extends Left<Size>>(what: T & Either<T>): T { return what; } const made = many({ kind: "y", d: 1, c: (v) => print(v + 4) }); made.c(1); // missed: comes last in step 5
export class Bar<T> { num!: number; Value = callme(new Foo(this)).bar.num; Field: number = callme(new Foo(this)).bar.num; } declare function callme(x: Foo<any>): Foo<any>; declare function callme(x: object): string; class Foo<T> { bar!: Bar<T>; constructor(bar: Bar<T>) { this.bar = bar; } } // missed: comes last in step 5
type Text = string; const check = () => 1; check.text = (v: unknown): asserts v is Text => {}; export function size(v: string | number) { check.text(v); return v.size() + check(); } // missed: comes last in step 5
const check = () => 1; check.fail = (): never => { throw "failed"; }; export function either(b: boolean) { let s: string; if (b) { s = "a"; } else { check.fail(); } return s; } // missed: comes last in step 5
interface Button { press(times: number): void; } class Button { press = (times: number): void => {}; } export function press(button: Button) { button.press(2); } // missed: comes last in step 5
const NAME = "size"; let changes = () => 1; changes[NAME] = 1; // missed: comes last in step 5
const NAME = "size"; let changes = () => 1; changes[NAME] = 1; print(changes.size); // missed: comes last in step 5
interface Tagged { (): string; list: number[]; } const LIST = "list"; const tagged: Tagged = () => ""; tagged[LIST] = []; print(tagged.list); // missed: comes last in step 5
