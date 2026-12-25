// Names that a class, an interface and a type alias declare twice, each on its own.
// ---
type A = { a: string }; class A { constructor(a: this) { const b: this = this; } }
class A { constructor(a: this) { const b: this = this; } } type A = { a: string };
type A = { a: string }; class A<T> { x!: T; f(): this { return this; } static s = 1; get(o: A<T>) { return o.x; } }
class A<T> { x!: T; f(): this { return this; } static s = 1; get(o: A<T>) { return o.x; } } type A = { a: string };
type A<T> = { a: T }; class A { constructor(a: this) { const b: this = this; } }
class A { constructor(a: this) { const b: this = this; } } type A<T> = { a: T };
type A<T> = { a: T }; class A<T> { x!: T; f(): this { return this; } static s = 1; get(o: A<T>) { return o.x; } }
class A<T> { x!: T; f(): this { return this; } static s = 1; get(o: A<T>) { return o.x; } } type A<T> = { a: T };
type A = { a: string } & { b: 1 }; class A { constructor(a: this) { const b: this = this; } }
class A { constructor(a: this) { const b: this = this; } } type A = { a: string } & { b: 1 };
type A = { a: string } & { b: 1 }; class A<T> { x!: T; f(): this { return this; } static s = 1; get(o: A<T>) { return o.x; } }
class A<T> { x!: T; f(): this { return this; } static s = 1; get(o: A<T>) { return o.x; } } type A = { a: string } & { b: 1 };
interface A { a: string; } class A { constructor(a: this) { const b: this = this; } }
class A { constructor(a: this) { const b: this = this; } } interface A { a: string; }
interface A { a: string; } class A<T> { x!: T; f(): this { return this; } static s = 1; get(o: A<T>) { return o.x; } }
class A<T> { x!: T; f(): this { return this; } static s = 1; get(o: A<T>) { return o.x; } } interface A { a: string; }
interface A<T> { a: T; } class A { constructor(a: this) { const b: this = this; } }
class A { constructor(a: this) { const b: this = this; } } interface A<T> { a: T; }
interface A<T> { a: T; } class A<T> { x!: T; f(): this { return this; } static s = 1; get(o: A<T>) { return o.x; } }
class A<T> { x!: T; f(): this { return this; } static s = 1; get(o: A<T>) { return o.x; } } interface A<T> { a: T; }
enum A { X } class A { constructor(a: this) { const b: this = this; } }
class A { constructor(a: this) { const b: this = this; } } enum A { X }
enum A { X } class A<T> { x!: T; f(): this { return this; } static s = 1; get(o: A<T>) { return o.x; } }
class A<T> { x!: T; f(): this { return this; } static s = 1; get(o: A<T>) { return o.x; } } enum A { X }
const enum A { X } class A { constructor(a: this) { const b: this = this; } }
class A { constructor(a: this) { const b: this = this; } } const enum A { X }
const enum A { X } class A<T> { x!: T; f(): this { return this; } static s = 1; get(o: A<T>) { return o.x; } }
class A<T> { x!: T; f(): this { return this; } static s = 1; get(o: A<T>) { return o.x; } } const enum A { X }
namespace A { export const z = 1; } class A { constructor(a: this) { const b: this = this; } }
class A { constructor(a: this) { const b: this = this; } } namespace A { export const z = 1; }
namespace A { export const z = 1; } class A<T> { x!: T; f(): this { return this; } static s = 1; get(o: A<T>) { return o.x; } }
class A<T> { x!: T; f(): this { return this; } static s = 1; get(o: A<T>) { return o.x; } } namespace A { export const z = 1; }
namespace A { export type Z = 1; } class A { constructor(a: this) { const b: this = this; } }
class A { constructor(a: this) { const b: this = this; } } namespace A { export type Z = 1; }
namespace A { export type Z = 1; } class A<T> { x!: T; f(): this { return this; } static s = 1; get(o: A<T>) { return o.x; } }
class A<T> { x!: T; f(): this { return this; } static s = 1; get(o: A<T>) { return o.x; } } namespace A { export type Z = 1; }
function A() {} class A { constructor(a: this) { const b: this = this; } }
class A { constructor(a: this) { const b: this = this; } } function A() {}
function A() {} class A<T> { x!: T; f(): this { return this; } static s = 1; get(o: A<T>) { return o.x; } }
class A<T> { x!: T; f(): this { return this; } static s = 1; get(o: A<T>) { return o.x; } } function A() {}
const A = 1; class A { constructor(a: this) { const b: this = this; } }
class A { constructor(a: this) { const b: this = this; } } const A = 1;
const A = 1; class A<T> { x!: T; f(): this { return this; } static s = 1; get(o: A<T>) { return o.x; } }
class A<T> { x!: T; f(): this { return this; } static s = 1; get(o: A<T>) { return o.x; } } const A = 1;
let A = 1; class A { constructor(a: this) { const b: this = this; } }
class A { constructor(a: this) { const b: this = this; } } let A = 1;
let A = 1; class A<T> { x!: T; f(): this { return this; } static s = 1; get(o: A<T>) { return o.x; } }
class A<T> { x!: T; f(): this { return this; } static s = 1; get(o: A<T>) { return o.x; } } let A = 1;
class A { q = 1; } class A { constructor(a: this) { const b: this = this; } }
class A { constructor(a: this) { const b: this = this; } } class A { q = 1; }
class A { q = 1; } class A<T> { x!: T; f(): this { return this; } static s = 1; get(o: A<T>) { return o.x; } }
class A<T> { x!: T; f(): this { return this; } static s = 1; get(o: A<T>) { return o.x; } } class A { q = 1; }
class A<U> { q!: U; } class A { constructor(a: this) { const b: this = this; } }
class A { constructor(a: this) { const b: this = this; } } class A<U> { q!: U; }
class A<U> { q!: U; } class A<T> { x!: T; f(): this { return this; } static s = 1; get(o: A<T>) { return o.x; } }
class A<T> { x!: T; f(): this { return this; } static s = 1; get(o: A<T>) { return o.x; } } class A<U> { q!: U; }
declare class A { q: number; } class A { constructor(a: this) { const b: this = this; } }
class A { constructor(a: this) { const b: this = this; } } declare class A { q: number; }
declare class A { q: number; } class A<T> { x!: T; f(): this { return this; } static s = 1; get(o: A<T>) { return o.x; } }
class A<T> { x!: T; f(): this { return this; } static s = 1; get(o: A<T>) { return o.x; } } declare class A { q: number; }
declare function A(): void; class A { constructor(a: this) { const b: this = this; } }
class A { constructor(a: this) { const b: this = this; } } declare function A(): void;
declare function A(): void; class A<T> { x!: T; f(): this { return this; } static s = 1; get(o: A<T>) { return o.x; } }
class A<T> { x!: T; f(): this { return this; } static s = 1; get(o: A<T>) { return o.x; } } declare function A(): void;
type A = 1; class A { constructor(a: this) { const b: this = this; } }
class A { constructor(a: this) { const b: this = this; } } type A = 1;
type A = 1; class A<T> { x!: T; f(): this { return this; } static s = 1; get(o: A<T>) { return o.x; } }
class A<T> { x!: T; f(): this { return this; } static s = 1; get(o: A<T>) { return o.x; } } type A = 1;
type A = A[]; class A { constructor(a: this) { const b: this = this; } }
class A { constructor(a: this) { const b: this = this; } } type A = A[];
type A = A[]; class A<T> { x!: T; f(): this { return this; } static s = 1; get(o: A<T>) { return o.x; } }
class A<T> { x!: T; f(): this { return this; } static s = 1; get(o: A<T>) { return o.x; } } type A = A[];
type A<T> = { a: T }; interface A<T> { b: T; f(): this; } declare const a: A<number>; const n: string = a.a;
interface A<T> { b: T; f(): this; } type A<T> = { a: T }; declare const a: A<number>; const n: string = a.b;
type A = { a: 1 }; interface A<T> { b: T; f(x: A<T>): this; }
interface A<T> { b: T; f(x: A<T>): this; } type A = { a: 1 };
interface A { b: 1; } type A<T> = { a: T; b: A };
type A = 1; type A<T> = T; const a: A = 2;
type A<T> = T; type A = 1; const a: A<2> = 3;
type A = 1; type A = 2; type A = 3; const a: A = 4;
type A = 1; class A { x = 1; } class A { y = 1; } new A().x; new A().y;
type A = 1; interface A { x: 1 } class A { y: this = this; }
class A { x = 1; } type A = 1; type A = 2; new A().y;
type A = 1; class A<T> { static f<U>(x: U): A<U> { return new A<U>(); } x!: T; }
type A = 1; class A { static x = 1; } A.x; const B = A; new B(); const b: A = 2;
type A = 1; class A {} class B extends A { f(): this { return this; } }
type A = 1; abstract class A { abstract f(): void; } new A();
type A = 1; class A { private x = 1; f(o: A) { return this.x; } }
type A = 1; class A { constructor(public x: number) {} } new A("a");
type A = 1; class A implements Missing {}
type A = 1; class A extends A {}
type A = 1; export class A { x: this = this; }
export type A = 1; class A { x: this = this; }
export type A = 1; export class A { x: this = this; }
export type A = 1; export default class A { x: this = this; } // differs: roblox-ts says it of the default export
type A = 1; declare class A { x: this; }
function f() { type A = 1; class A<T> { x: this = this; y!: T; } return new A(); }
namespace N { type A = 1; class A { x: this = this; } }
namespace N { export type A = 1; export class A { x: this = this; } } const x: N.A = 2; new N.A();
type A = 1; const B = class A { x: this = this; };
function f<A>() { class A { x: this = this; } return new A(); }
function f<A>() { type A = 1; class A { x: this = this; } }
function f<A>() { interface A { x: 1 } const a: A = 1; }
function f<A>() { { class A {} new A(); } }
function f<A>() { enum A { X } }
function f<A>() { const A = 1; return A; }
class C { m<A>() { class A {} new A(); } }
const f = <A,>() => { class A {} new A(); };
class C<A> { m() { class A {} new A(); } }
class {} class {}
class { x: this = this; }
type = 1; class { x: this = this; }
class string { x: this = this; }
class any<T> { x: this = this; }
type A = 1; enum A { X } A.X;
enum A { X } type A = 1; const a: A = 1;
type A = 1; namespace A { export const x = 1; } A.x;
type A = 1; function A() { return 1; } A(); class A { x: this = this; } // differs: the function and the class are told against each other too
type A = 1; class A { x: this = this; } interface A { z: 1 } new A().z;
type A = 1; class A { x: this = this; } namespace A { export const z = 1; } A.z;
class A { x: this = this; } class A<T> { y: T; } new A().x;
class A<T> { x!: T; } class A { y: this = this; } new A().x;
const A = 1; class A { y: this = this; } new A();
const A = 1; class A<T> { y: this = this; z!: T; f(o: A<T>) { return o.z; } }
enum A { X } class A<T> { y: this = this; z!: T; f(o: A<T>) { return o.z; } }
function A() {} class A<T> { y: this = this; z!: T; f(o: A<T>) { return o.z; } } new A<number>().z;
namespace A { export const z = 1; } class A { y: this = this; } new A().y; A.z;
namespace A { export const z = 1; } class A<T> { y: this = this; z!: T; } new A<number>().z; const a: A<string> = 1;
type A = { a: string } & { b: 1 }; class A { constructor(a: this) { const b: this = this; } } new A().b;
type A = 1; export type A = 2;
export type A = 1; type A = 2;
type A = 1; export interface A { x: 1 }
interface A { x: 1 } export type A = 1;
class A { x = 1; } export type A = 1;
interface A { x: 1 } export class A { y = 1; }
export interface A { x: 1 } type A = 1;
export type A = 1; interface A { x: 1 }
export class A { x = 1; } type A = 1;
export {}; namespace N { export type A = 1; type A = 2; }
export {}; namespace N { export type A = 1; interface A { x: 1 } }
declare namespace N { export type A = 1; type A = 2; }
declare namespace N { type A = 1; class A {} } const a: N.A = 2;
declare namespace N { export type A = 1; interface A { x: 1 } export {}; }
