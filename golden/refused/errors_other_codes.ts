// Programs that both refuse, and Bloodmoon refused with another code or in another place: found with
// the tests of TypeScript.
// ---
let x = "\u{67";
let x = "ab\u{67cd"; let y = 1;
let x = `ab\u{67cd`; let y = 1;
let x = "\u{"; let y = 1;
let x = "\u{110000"; let y = 1;
let x = "\u{67 }"; let y = 1;
let x = "\u{00000000000067}⏎let y = 1;
async function fn5(): PromiseLike<void> { }
interface Thenable { then(): void } async function fn6(): Thenable { }
class C { static async m(): PromiseLike<number> { return 1; } }
async function f(): Promise<number> | undefined { return 1; }
async function f(): Promise<number> | PromiseLike<string> { return 1; }
async function f(): number { }
interface P<T> extends Promise<T> {} async function f(): P<number> { return "a"; }
interface Th { then(cb: (x: any) => void): void } async function f(): Th { return 1; }
interface Th { then(cb: (x: any) => void): void } interface Q { then(): void } async function f(): Th | Q | string { return 1; }
function* g() { class C { x = yield 0; } }
function* g(): Generator<number> { class C { x = yield 0; } }
function* g() { class C { [yield 1] = yield 2; } }
function* g() { class C { static x = yield 0; [yield 1]() {} } }
function* g() { const o = { [yield 1]() {} }; const p = { [yield 1]: 1 }; class C { *[yield 1]() {} get [yield 2]() { return 1; } } }
interface I<T> { [foo<T>()](): void } declare function foo<T>(): "a";
interface I<T> { bar(): string; [foo<T>()](): void; } function foo<T>() { return '' }
class C<T> { [foo<T>()](): void {} } declare function foo<T>(): "a";
class C<T> { x!: { [foo<T>()]: T }; } declare function foo<T>(): "a";
class C<T> { [foo<{ a: T }>()] = 1; m() { class D { [foo<T>()] = 1; } } } declare function foo<T>(): "a";
type A<T> = { [foo<T>()]: T }; declare function foo<T>(): "a";
function f<T>() { class C<U> { [foo<T>()] = 1; [foo<U>()] = 2; } } declare function foo<T>(): "a";
class C { #bar = 1 } const badAlways: C["#bar"] = 3;
class C { #bar = 1; "#foo" = 2; } let a: C["#foo"] = 2; let b: C["#bar" | "#foo"]; let k: keyof C = "#bar"; declare const c: C; c["#bar"]; c["#foo"];
