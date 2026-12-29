// What the condition of a conditional type says of the type it checks, in its first branch.
interface Named { x: number; y: { z: string } } type Need<A extends { w: unknown }> = A; type Str<A extends string> = `${A}!`;
// ---
type X<A> = A extends { x: unknown } ? A["x"] : never; const v: X<{ x: 1 }> = 2;
type X<A> = A extends { x: unknown } ? 1 : A["x"];
type X<A> = A extends { x: unknown } ? A["y"] : never;
type X<A> = A extends { x: { y: unknown } } ? A["x"]["y"] : never; const v: X<{ x: { y: 1 } }> = 2;
type X<A> = A extends { x: unknown } ? A["x"] extends { y: unknown } ? 0 : A["x"]["y"] : never;
type X<A> = A extends { x: unknown } ? A extends { y: unknown } ? A["x"] | A["y"] : A["x"] : never; const v: X<{ x: 1; y: 2 }> = 3;
type X<A> = A extends { x: infer U } ? U extends { y: unknown } ? U["y"] : [U, A["x"]] : never; const v: X<{ x: { y: 1 } }> = 3; const w: X<{ x: 1 }> = 3;
type X<A> = A extends { x: infer U } ? U["y"] : never;
type X<A> = "x" extends keyof A ? A["x"] : never; const v: X<{ x: 1 }> = 3;
type X<A, K> = K extends keyof A ? 0 : A[K];
type X<A, B> = A | B extends { x: unknown } ? (A | B)["x"] : never; const v: X<{ x: 1 }, { x: 2 }> = 3;
type X<A, B> = A | B extends { x: unknown } ? A["x"] : never;
type X<A, B> = [A, B] extends [{ x: unknown }, { y: unknown }] ? A["x"] : never;
type X<A> = A extends { x: unknown } | { y: 2 } ? A["x"] : never;
type X<A> = { [K in keyof A]: A[K] extends { x: unknown } ? A[K]["x"] : never }; const v: X<{ a: { x: 1 } }> = 3;
type X<A> = { [K in keyof A]: A[K] extends { x: unknown } ? 0 : A[K]["x"] };
interface I<A> { m(): A extends { x: unknown } ? A["x"] : never } declare const i: I<{ x: 1 }>; const v: string = i.m();
interface I<A> { m(): A extends { x: unknown } ? never : A["x"] }
class C<A> { m(): A extends { x: unknown } ? A["x"] : never { return undefined as never; } } const v: string = new C<{ x: 1 }>().m();
class C<A> { m!: A extends { x: unknown } ? never : A["x"]; }
function f<A>(a: A): A extends { x: unknown } ? A["x"] : never { return undefined as never; } const v: string = f({ x: 1 });
function f<A>(a: A): A extends { x: unknown } ? never : A["x"] { return undefined as never; }
type X<A> = A extends any ? A["x"] : never;
type X<A> = A extends { x: unknown } ? A extends any ? A["x"] : never : never;
type X<A> = A extends { x: unknown } ? A extends unknown ? A["x"] : never : never;
type X<A> = A extends { x: unknown } ? A extends Nope ? A["x"] : 0 : never;
type X<A> = A extends any ? Str<A> : never; // wording: as TypeScript 7.1 says it
type X<A> = [A] extends [{ x: unknown }] ? A["x"] : never; const v: X<{ x: 1 }> = 2;
type X<A> = [(A)] extends [({ x: unknown })] ? A["x"] : never; const v: X<{ x: 1 }> = 2;
type X<A> = ([A]) extends ([{ x: unknown }]) ? A["x"] : never;
type X<A> = [a: [A]] extends [a: [{ x: unknown }]] ? A["x"] : never;
type X<A> = [A?] extends [{ x: unknown }?] ? A["x"] : never;
type X<A> = [a?: A] extends [a?: { x: unknown }] ? A["x"] : never;
type X<A> = [...A[]] extends [...{ x: unknown }[]] ? A["x"] : never; const v: X<{ x: 1 }> = 2;
type X<A> = [...(A[])] extends [{ x: unknown }] ? A["x"] : never;
type X<A> = [...a: A[]] extends [...a: { x: unknown }[]] ? A["x"] : never;
type X = Named extends { w: unknown } ? Need<Named> : never;
type X = Named extends { w: unknown } ? (a: Need<Named>) => void : never; // differs: as TypeScript 7.1 judges it
type X = Named extends { w: unknown } ? { m(a: (b: Need<Named>) => void): Need<Named> } : never;
type X = Named["y"] extends { w: unknown } ? new (a: Need<Named["y"]>) => void : never; // differs: as TypeScript 7.1 judges it
type X<A> = A extends { w: unknown } ? (a: Need<A>, b: (c: Need<A>) => void) => Need<A> : never; const v: X<{ w: 1 }> = 2;
type X<A> = keyof A extends string ? (a: Str<keyof A>) => void : never;
type X<A> = keyof A extends string ? Str<keyof A> : never;
