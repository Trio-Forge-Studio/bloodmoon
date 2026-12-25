// The declarations of one method agree on `?`, also where interfaces and a class merge.
// ---
interface A { m?(this: void, a: () => void): number } interface A { m(a: number[]): number[] } declare const v: A; const { m: f } = v; print(f);
interface A { m(): void } interface A { m?(): void }
interface A { m?(): void } interface A { m?(): void }
interface A { m(): void } interface A { m(): void }
interface A { m?(): void; m(): string } interface A { m?(): number; m(): boolean }
interface A { m(): void } interface A { m?(): void } interface A { m(): number }
interface A { m?(): void } interface A { m(): void } interface A { m(): number }
interface A { m?(): void } interface A { m?: number }
interface A { m?: () => void } interface A { m(): void }
interface A { "m"?(): void } interface A { ["m"](): void }
interface A { 1?(): void } interface A { "1"(): void }
interface A<T> { m?(t: T): void } interface A<T> { m(t: T[]): void }
interface A { m?<T>(t: T): void } interface A { m<T>(t: T[]): void }
interface A { a: { m?(): void; m(): void } } interface A { b: { m?(): void } }
type A = { m?(): void; m(): void; }; type B = { m(): void; m?(): void; m(): number };
let a: { m?(): void; m(): void } | undefined;
interface B { m?(): void } interface A extends B { m(): void }
class C { m() {} } interface C { m?(): void }
interface C { m?(): void } class C { m() {} }
class C { m?() {} } interface C { m(): void }
interface C { m(): void } class C { m?() {} }
class C { m() {} } interface C { m(): void }
class C { m() {} } interface C { m(a: string): number }
interface C { m(a: string): number } class C { m() {} }
class C { m(a: number) { print(a); } } interface C { m(a: string): void }
class C { m?(): void } interface C { m(): void }
class C { m(): void; m(a?: number) { print(a); } } interface C { m?(): void }
class C { private m() {} } interface C { m(): void }
interface C { m(): void } class C { protected m() {} }
class C { public m() {} } interface C { m(): void }
abstract class C { abstract m(): void } interface C { m(): void }
interface C { m(): void } abstract class C { abstract m(): void }
abstract class C { protected abstract m?(): void } interface C { m(): void }
abstract class C { abstract m(): void; abstract m?(): void }
abstract class C { abstract m(): void; m() {} }
class C { static m() {} } interface C { m?(): void }
class C { m?(): void; m() {} }
class C { m(): void; m?() {} }
class C { m?(): void; m(a: string): void; m?(a?: string) { print(a); } }
class C { private m(): void; public m(a: string): void; protected m(a?: string) { print(a); } }
class C { m?() {} m?() {} }
declare class C { m?(): void; m(): void } interface C { m(): number }
declare class C { m(): void } interface C { m?(): number } interface C { m?(): string }
class C { m = 1 } interface C { m?(): void }
class C { get m() { return 1; } } interface C { m?(): void }
namespace N { export interface A { m?(): void } } namespace N { export interface A { m(): void } }
namespace N { export interface A { m?(): void } export interface A { m(): void } } interface A { m(): void }
export interface A { m?(): void } export interface A { m(): void }
declare global { interface A { m?(): void } } export {}; declare global { interface A { m(): void } }
export {}; interface Array<T> { size?(): T }
function f?() {} f();
export function f(): void; function f() {}
function f(): void; export function f() {} // differs: what comes later counts as exported alone, which is said once more
export function f(): void; export function f(a?: number) { print(a); }
declare function f(): void; function f() {}
declare function f(): void; export declare function f(a: number): void; // differs: what comes later counts as exported alone, which is said once more
export declare function f(): void; declare function f(a: number): void;
namespace N { export function f(): void; function f() {} }
namespace N { function f(): void; export function f() {} f(); }
declare namespace N { export function f(): void; function f(a: number): void; }
declare namespace N { export function f(): void; function f(a: number): void; export {}; }
declare namespace N { export {}; export function f(): void; function f(a: number): void; }
declare namespace N { export function f(): void; function f(a: number): void; const x: 1; export { x }; }
declare global { export function f(): void; function f(a: number): void; } export {};
class C<T> { m(a: T): void {} } interface C<T> { m(a: T): void; m(a: T[]): void }
class C { m(a: number | string): void { print(a); } } interface C { m(a: number): void } interface C { m(a: string): void; m(a: 1): string }
class C { m(a: string): void; m(a: string) { print(a); } } interface C { m(a: number): void }
export default function f(): void; export function f() {}
export default function f(): void; export default function f() {}
const o = { m?() {} };
const s = "x"; interface A { [s]?(): void } interface A { [s](): void }
interface A { m?(): void } interface A { m(): void } declare const v: A; v.m(); v.m?.();
interface A { m?(): void } interface A { m?(): number } declare const v: A | undefined; v.m();
interface A { m(): void } interface A { m?: () => number } declare const v: A; v.m();
interface A { m?: () => number } interface A { m(): void } declare const v: A; v.m();
