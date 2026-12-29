// Which signature a decorator is called with, and why it takes none.
// ---
declare function dec<T>(target: T): T; class C { @dec method() {} }
declare function dec<T>(target: T): T; @dec class C { a = 1 } print(new C().a);
declare function dec<T>(target: T): void; class C { @dec method() {} @dec prop = 1; @dec static s() {} m(@dec x: number) {} }
declare function dec<T>(target: T, key: string): void; class C { @dec method() {} @dec prop = 1; @dec static s() {} }
declare function dec<T extends object>(target: T, key: keyof T): void; class C { @dec method() {} @dec prop = 1; @dec static s() {} }
declare function dec<T, K extends keyof T>(target: T, key: K, d: TypedPropertyDescriptor<T[K]>): void; class C { @dec method() {} }
declare function dec<T>(target: object, key: string, d: TypedPropertyDescriptor<T>): TypedPropertyDescriptor<T>; class C { @dec method() {} @dec other(n: number) { return n; } }
declare function dec<T extends (...a: never[]) => unknown>(target: object, key: string, d: TypedPropertyDescriptor<T>): void; class C { @dec method() {} @dec other(n: number) { return n; } }
declare function dec(target: object, key: string, d: TypedPropertyDescriptor<() => number>): void; class C { @dec method() {} @dec other() { return 1; } @dec third(n: number) { return 1; } }
interface I<T> { prototype: T; m: () => T } function dec<T>(c: I<T>) {} @dec class C { _brand = 1; static m() {} }
interface I<T> { prototype: T; m: () => T } function dec<T>(c: I<T>) {} @dec class C { _brand = 1; static m() { return new C(); } }
declare function dec<T extends new (...a: any[]) => object>(c: T): T; @dec class A {} @dec class B { constructor(x: number) { print(x); } } @dec abstract class D {}
declare function dec<T extends abstract new (...a: any[]) => object>(c: T): T; @dec abstract class D {}
declare function dec<T extends new (...a: never[]) => { name: string }>(c: T): void; @dec class A { name = ""; } @dec class B {} 
declare function dec(c: new () => object): void; @dec class A {} @dec class B { constructor(x: number) { print(x); } } @dec class E { constructor(x?: number) { print(x); } }
declare function dec<T>(c: T): new () => object; @dec class A { x = 1; }  // wording: as TypeScript 7.1 says it
declare function dec(c: unknown): string; @dec class A {} class B { @dec m() {} @dec p = 1; }
declare function dec(...a: unknown[]): void; @dec class A { @dec m() {} @dec p = 1; @dec static s = 1; n(@dec x: number) {} constructor(@dec y: number) {} }
declare function dec(): void; @dec class A {} class B { @dec m() {} @dec p = 1; }
declare function dec(a: unknown, b: unknown, c: unknown, d: unknown): void; @dec class A {} class B { @dec m() {} @dec p = 1; n(@dec x: number) {} }
declare function make(n: number): (target: object, key: string) => void; class B { @make(1) p = 1; @make("a") q = 1; @make(1) m() {} @make r = 1; }
declare function make<T>(v: T): (target: object, key: string, d: TypedPropertyDescriptor<() => T>) => void; class B { @make(1) m() { return 1; } @make("a") n() { return 1; } }
declare class P { decorate<T>(this: P, v: T, k: string, d: unknown): void; free<T>(v: T, k: string): void } declare const i: P; class C { @i.decorate a() {} @(i["decorate"]) b() {} @((i.decorate)) c() {} @i.free d() {} }
declare class P { decorate<T>(this: P, v: T): T; } declare const i: P; class C { @i.decorate a() {} } @i.decorate class D {}
declare class P { decorate(this: void, v: unknown): void; other(this: string, v: unknown): void } declare const i: P; class C { @i.decorate a() {} @i.other b() {} }
declare class P { decorate(this: P, v: object, k: string): void } class E extends P { m() { class C { @(super.decorate) a() {} @(this.decorate) b() {} } return C; } }
declare const o: { a: { dec(this: { dec: unknown }, v: unknown): void } }; class C { @o.a.dec p = 1; @o.a.dec m() {} }
declare function dec(target: object, key: string, index: number): void; class C { m(@dec x: number) {} constructor(@dec y: number) {} static s(@dec z: number) {} }
declare function dec(target: object, key: string | undefined, index: number): void; class C { m(@dec x: number) {} constructor(@dec y: number) {} }
declare function dec<T>(target: T, key: undefined, index: 0): void; class C { constructor(@dec y: number, @dec z: string) {} }
declare function dec<T, K extends keyof T>(target: T, key: K, index: number): void; class C { m(@dec x: number) {} constructor(@dec y: number) {} }
declare function dec(t: C, k: "m" | "n"): void; class C { @dec m() {} @dec n = 1; @dec o = 1; @dec static m() {} } // wording: as TypeScript 7.1 says it
declare function dec(t: typeof C): void; @dec class C { @dec static m() {} @dec n = 1; }
declare const dec: ClassDecorator; @dec class C {} class D { @dec m() {} } declare const pd: PropertyDecorator; class F { @pd a = 1; @pd m() {} } declare const md: MethodDecorator; class G { @md a = 1; @md m() {} } declare const qd: ParameterDecorator; class H { m(@qd a: number) {} constructor(@qd b: number) {} }
declare function dec(c: unknown): void; declare function dec(t: object, k: string): void; declare function dec(t: object, k: string, n: number): void; @dec class A { @dec p = 1; @dec m() {} n(@dec x: number) {} }
declare function dec(c: number): void; declare function dec(t: object, k: number): void; @dec class A { @dec p = 1; }
declare const dec: any; @dec class A { @dec p = 1; @dec m() {} @dec() q = 1; n(@dec x: number) {} }
declare const dec: undefined | ((t: unknown) => void); @dec class A {} class B { @dec p = 1; } declare const un: unknown; @un class D {} declare const no: number; @no class E {}
export function classExtender<T>(superClass: T): T { return class extends superClass {}; }
class My { private x = 1; } export function ext<T extends new (...args: string[]) => My>(s: T): T { return class deco extends s { constructor(...args: any[]) { super(...args); } }; }
class My { x = 1; } export function ext<T extends new (...args: any[]) => My>(s: T): T { return class deco extends s { y = 2; }; } @ext class Q extends My {} print(new Q().x);
declare function dec<T>(t: T): T | undefined; class C { @dec m() {} } @dec class D {} declare function d2(t: unknown): void | undefined; class E { @d2 m() {} @d2 p = 1; }
declare function dec(t: unknown, k: string, d: unknown): TypedPropertyDescriptor<() => string>; class C { @dec m() { return 1; } @dec n() { return ""; } }
class C { @dec #p = 1; @dec m() {} } declare function dec(t: C, k: string): void;
declare function dec(t: unknown, k: symbol): void; declare const s: unique symbol; class C { @dec [s]() {} @dec m() {} } declare function d3(t: unknown, k: 1): void; class D { @d3 1 = 1; @d3 "1"() {} @d3 2 = 1; }
abstract class A { @dec abstract m(): void; @dec abstract p: number; @dec declare q: number; @dec o(): void; @dec o(n?: number) {} } declare function dec(t: unknown, k: string): void;
declare function dec(c: number): void; declare function dec(c: string): void; @dec class A {} // wording: as TypeScript 7.1 says it
declare function dec(c: number): void; declare function dec(c: string): void; declare function dec(c: boolean): void; @dec class A {} // wording: as TypeScript 7.1 says it
declare function dec(c: number): void; declare function dec(c: string): void; declare function dec(c: boolean): void; declare function dec(c: symbol): void; @dec class A {}
declare function dec(c: number): string; declare function dec(c: string): string; @dec class A {} class B { @dec p = 1; @dec m() {} } // wording: as TypeScript 7.1 says it
declare function dec(c: number): string; declare function dec<T>(c: T[]): T; @dec class A {} class B { @dec p = 1; @dec m() {} } // wording: as TypeScript 7.1 says it
declare function dec(t: object, k: number): void; declare function dec(t: object, k: boolean, d: unknown): void; class B { @dec p = 1; @dec m() {} n(@dec x: number) {} } // wording: as TypeScript 7.1 says it
declare function dec<T>(target: T, k: keyof T): void; class C { @dec ["a"]() {} @dec ["b"] = 1; @dec c = 1; @dec 1 = 1; @dec "d-e" = 1; }
declare function dec(t: unknown, k: string): void; declare const s: unique symbol; class C { @dec [s]() {} @dec [s] = 1; @dec m() {} } // differs: as TypeScript 7.1 judges it
declare function dec(t: unknown, k: "a"): void; class C { @dec ["a"]() {} @dec a2() {} } class D { @dec a() {} } class E { @dec "a"() {} }
declare function dec<K extends PropertyKey>(t: unknown, k: K): void; declare const s: unique symbol; class C { @dec [s]() {} @dec ["x"]() {} @dec y() {} }
declare function dec(t: unknown, k: string | symbol): void; const e = "q"; class C { @dec [e]() {} @dec [Symbol.iterator]() {} @dec "x"() {} n(@dec y: number) {} }
declare const o: { a(this: void, t: unknown): void; b(t: unknown): void; c: (this: object, t: unknown) => void; d(this: undefined, t: unknown): void; e(this: unknown, t: unknown): void }; class C { @o.a a() {} @o.b b() {} @o.c c() {} @o.d d() {} @o.e e() {} }
declare const o: { a(this: object, t: number): void; a(this: object, t: string): void }; @o.a class D {} class C { @o.a a() {} } // wording: as TypeScript 7.1 says it
declare const o: { a(this: object, t: unknown): void; a(this: void, t: unknown): void }; @o.a class D {} class C { @o.a a() {} }
declare function dec(t: unknown, ...rest: number[]): void; @dec class A { @dec p = 1; @dec m() {} n(@dec x: number) {} }
declare function dec(t: unknown, k: string, d: unknown, more: number): void; declare function dec2(t: unknown, k: string, d: unknown, more?: number): void; class A { @dec p = 1; @dec m() {} n(@dec x: number) {} @dec2 q = 1; @dec2 r() {} o(@dec2 x: number) {} }
declare const u: ((t: unknown) => void) | ((t: object, k: string) => void); @u class A { @u p = 1; @u m() {} } declare const v: { x: 1 } | undefined; @v class B {}
declare class K { constructor(t: unknown) } @K class A { @K m() {} } declare const f: Function; @f class B { @f m() {} } declare const nv: never; @nv class D {}
interface S { a: number; b?: string } declare function dec(t: S, k: string): void; class A { a = "x"; @dec p = 1; } class B { a = 1; b = 2; @dec p = 1; } class D { @dec p = 1; } // wording: as TypeScript 7.1 says it
declare function dec<T extends { id: number }>(t: T, k: keyof T): T[keyof T]; class A { id = 1; @dec p = 1; @dec m() {} }
declare function dec<T>(t: new () => T): new () => T; @dec class A { x = 1; } @dec class B { constructor(a: string) { print(a); } } @dec abstract class D { a = 1 }
declare function dec<T extends { new (...a: any[]): {} }>(c: T): { new (...a: any[]): { hello: string } } & T; @dec class A { x = 1 }
declare function dec<T extends { new (...a: any[]): {} }>(c: T): { new (...a: any[]): { hello: string } }; @dec class A { x = 1 } @dec class B {}
declare function dec(t: object, k: string, d: PropertyDescriptor): PropertyDescriptor; class A { @dec m() {} @dec get x() { return 1; } }
declare function dec(t: object, k: string, d: TypedPropertyDescriptor<(n: number) => void>): TypedPropertyDescriptor<(n: string) => void>; class A { @dec m(n: number) { print(n); } @dec b() {} @dec o(s: string) { print(s); } }
declare function dec(t: object, k: string): number | undefined; class A { @dec m() {} @dec p = 1; q(@dec a: number) {} }
declare function dec(t: object, k: string): "a"; class A { @dec m() {} @dec p = 1; q(@dec a: number) {} } declare function d2(t: unknown): 5; @d2 class B {}
declare function dec(t: object, k: string): never; class A { @dec m() {} @dec p = 1; } declare function d2(t: unknown): undefined; @d2 class B { @d2 m() {} @d2 q = 1 }
declare function dec(t: object, k: string): Promise<void>; class A { @dec m() {} @dec p = 1; } declare const pr: Promise<(t: unknown) => void>; @pr class B {}
export function f<T extends new (...args: any[]) => object>(b: T) { return class M extends b { hello = 1; }; } @f class Q {} class R extends f(class {}) {} print(new R().hello);
export function f<T extends abstract new (...args: any[]) => object>(b: T) { abstract class M extends b { hello = 1; } return M; } class R extends f(class {}) {} print(new R().hello);
export function f<T extends abstract new (...args: any[]) => object>(b: T) { return class M extends b { hello = 1; }; }
export function f<T extends object>(b: T) { class M extends b { hello = 1; } const m = new M(); const h: string = m.hello; return h; }
export function f<T extends (new (...args: any[]) => object) | undefined>(b: T) { class M extends b { hello = 1; } return new M().hello; }
export function f<T extends { new (...args: any[]): object; tag: string }>(b: T) { class M extends b { hello = 1; } const s: number = M.tag; return new M().hello + s; }
export function f<T extends { new (...args: any[]): object; new (x: number): object }>(b: T) { class M extends b { hello = 1; } return new M().hello; }
export function f<T extends new (...args: any[]) => { a: number }>(b: T) { class M extends b { constructor(...args: any[]) { super(...(args as [])); } hello = this.a; } return M; } const N = f(class { a = 1; }); print(new N().hello);
declare function dec(): void; declare function dec(t: unknown, k: string, d: unknown): void; class A { @dec p = 1; } @dec class B {} 
declare function dec(t: unknown): void; declare function dec(t: unknown, k: string, d: unknown, e: 1): void; class A { @dec p = 1; @dec m() {} n(@dec a: 1) {} }
declare function dec(t: unknown, k: string, d: unknown): void; declare function dec(t: unknown, k: string, d: unknown, e: 1): void; class A { @dec p = 1; } @dec class B {}
declare function dec(t: unknown, k: string, d: unknown): void; declare function dec(t: unknown, k: string, d: unknown, ...e: 1[]): void; class A { @dec p = 1; } @dec class B {}
export function f<T extends new (...args: any[]) => { a(x: number): number }>(b: T) { class M extends b { a(x: number | string): 1 { return 1; } } const z: string = new M().a(1); return z; }
export function f<T extends new (...args: any[]) => { a: number }>(b: T) { class M extends b { a = 1 as const; } const z: string = new M().a; const w: string = (new M() as { a: 1 }).a; return z + w; }
export function classExtender<T>(superClass: T): T { return class extends superClass {}; }
export function classExtender<T>(superClass: T): T { class Q extends superClass {} return Q; }
class My { private x = 1; } export function ext<T extends new (...args: string[]) => My>(s: T): T { return class deco extends s { constructor(...args: any[]) { super(...args); } }; }
class My { x = 1; } export function ext<T extends new (...args: string[]) => My>(s: T): T { return class deco extends s { constructor(...args: any[]) { super(...args); } }; }
class My { x = 1; } export function ext<T extends new (...args: string[]) => My>(s: T): T { return class deco extends s { constructor(...args: string[]) { super(...args); } }; }
class My { x = 1; } export function ext<T extends new (...args: string[]) => My>(s: T): T { return class deco extends s { y = 1; }; }
class My { x = 1; } export function ext<T extends new () => My>(s: T): T { return class deco extends s { y = 1; }; }
class My { x = 1; } export function ext<T extends new (a: any) => My>(s: T): T { return class deco extends s { y = 1; }; }
class My { x = 1; } export function ext<T extends new (...args: unknown[]) => My>(s: T): T { return class deco extends s { y = 1; }; }
class My { x = 1; } export function ext<T extends typeof My>(s: T): T { return class deco extends s { y = 1; }; }
class My { x = 1; } export function ext<T extends new (...args: any[]) => My>(s: T): T { return class deco extends s { constructor(...args: unknown[]) { super(...(args as never[])); } }; }
class My { x = 1; } export function ext<T extends new (...args: any[]) => My>(s: T): T { return class deco extends s { constructor(a: number) { super(a); } }; }
declare const s: unique symbol; declare function g(x: string): void; g(s); const z: string = s; declare function h(x: "a" | number): void; h(s); let l = s; g(l); g(Symbol.iterator); print(z);
declare namespace A.B { const s: unique symbol; } declare function g(x: string): void; g(A.B.s); const z: string = A.B.s; const y: never = A.B.s; const x: 1 = A.B.s; print(z, y, x);
declare const s: unique symbol; declare const r: unique symbol; const z: typeof s = r; const y: { a: string } = { a: s }; const x: string[] = [s, r]; const w: { a: typeof s } = { a: r }; print(z, y, x, w);
declare const s: unique symbol; function f<T extends string>(t: T) { return t; } f(s); f<typeof s>(s); type Q<T extends string> = T; type P = Q<typeof s>; const m: symbol = s; const q: P = m; print(q, s satisfies string);
const mark = "a" as any; function wantsSymbol(t: object, k: symbol, d: TypedPropertyDescriptor<() => void>) {} function wantsA(t: object, k: "a", d: TypedPropertyDescriptor<() => void>) {} export class C { @wantsSymbol [mark]() {} } export class D { @wantsA [mark]() {} }
const mark = "a" as any; declare function n(t: object, k: number): void; declare function g<K>(t: object, k: K): K; export class C { @n [mark]() {} @g [mark]() {} } export class D { @n [mark] = 1; @g [mark] = 1; }
declare const mark: never; declare function wantsA(t: object, k: "a"): void; export class D { @wantsA [mark]() {} } export class F { m(@p x: number) {} [mark](@p x: number) {} } declare function p(t: object, k: number | undefined, i: number): void;
declare const mark: any; declare function p(t: object, k: number, i: number): void; export class F { [mark](@p x: number) {} [gone](@p x: number) {} }
declare const mark: unknown; declare function p(t: object, k: number): void; export class F { @p [mark]() {} @p [undefined]() {} @p [1]() {} @p [`a`]() {} }
declare const a: unique symbol; declare const b: unique symbol; declare const both: typeof a | typeof b; declare const some: symbol; declare const mix: typeof a | "x"; declare function p(t: object, k: symbol): void; export class F { @p [both]() {} @p [some]() {} @p [mix]() {} }
declare function p(t: object, k: symbol): void; export function f<K extends symbol>(k: K) { return class { [k]() {} }; } export function g<K extends symbol, L extends string>(k: K, l: L) { class G { @p [k]() {} @p [l]() {} } return G; }
