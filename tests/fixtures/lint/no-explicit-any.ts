// rules: @typescript-eslint/no-explicit-any
declare const a: any, b: any[], c: Array<any>, d: { e: any; [key: string]: any }, f: (g: any) => any;
type Key = keyof any;
type Own<T extends any = any> = T extends any ? [any, ...any[]] : { [K in keyof T]: any };
interface Plain<T> { (h: any): T; new (i: (any)): any; j(...k: any[]): any }
class Holder<T> { l: any; m = 1 as any; n(o: any = 1): any { return <any>o; } }
export function use(this: any, ...p: any): p is any { return a satisfies any; }
const q = new Holder<any>(), r = use<any>;
try {} catch (e: any) {}
export type { Key, Own, Plain };

// Names, and no types.
interface any2 extends any {}
class Other implements any {}
declare namespace N { type any = 1; }
let s: N.any, t = { any: 1 }.any, u: unknown, v: "any", w: { any: 1 };
use(b, c, d, f, q, r, s!, t, u, v!, w!, Other);
