// Overloads whose implementation takes less.
// ---
function f(a: number): number; function f(a: never): unknown { return a; }
function f(a: number): number; function f(a: 1): unknown { return a; }
function f(a: string): number; function f(a: number): unknown { return a; }
function f(a: { x: number }): number; function f(a: { x: never }): unknown { return a; }
function f(a: number): number; function f(a: never[]): unknown { return a; }
function f(a: number[]): number; function f(a: never[]): unknown { return a; }
function f(...a: number[]): number; function f(...a: never[]): unknown { return a; }
function f(a: undefined): number; function f(a: never): unknown { return a; }
function f(a?: number): number; function f(a: number): unknown { return a; }
function f(a: number, b?: string): number; function f(a: number, b: string): unknown { return a; }
function f(a: number): number; function f(a: number, b: string): unknown { return a; }
function f<T>(a: T): T; function f(a: never): unknown { return a; }
function f(a: string, b: number): string; function f(...a: string[]): unknown { return a[0]; }
function f(cb: (x: number) => void): string; function f(cb: (x: number | string) => void): unknown { return 1; }
function f(cb: () => unknown): string; function f(cb: () => string): unknown { return cb(); }
function f(a: Instance): string; function f(a: Part): unknown { return a; }
function f(this: Instance): string; function f(this: Part): unknown { return this; }
function f(a: { x: number }): string; function f(a: { x: number; y: string }): unknown { return a; }
function f(a: number[] | undefined): string; function f(a: number[]): unknown { return a; }
class C { static f(a: number): number; static f(a: string): unknown { return a; } }
namespace N { export function f(a: number): number; export function f(a: 1): unknown { return a; } }
export default function f(a: number): number; export default function f(a: 1): unknown { return a; }
