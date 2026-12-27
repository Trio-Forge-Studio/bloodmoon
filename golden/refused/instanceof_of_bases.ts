interface G<T> extends Vector3 { (): string; t: T }
interface N extends Vector3 { (): string }
interface M extends G<number> { m: 1 }
interface E<T> extends Vector3 {}
interface H<T> extends N { h: T }
interface I extends H<string> {}
declare const g: G<number>, n: N, m: M, h: H<number>, i: I;
declare const x: object;
interface Empty {}
interface C1 extends Empty { (): string }
interface EG<T> {}
interface C2 extends EG<string> { (): string }
interface K { (): string; k: 1 }
declare const c1: C1, c2: C2;
interface W<T> { w: T; (): void }
interface W2 extends W<string> {}
interface D2 extends K, Empty {}
interface D3 extends Partial<K> { (): string }
type Rx = Vector3 & K;
interface D4 extends Rx {}
type RG<T> = G<T> & K;
interface D5 extends RG<string> {}
interface D6 extends RBXScriptSignal { (): string }
interface D7 extends Array<string> { (): string }
// ---
const r = x instanceof g;
const r = x instanceof n;
const r = x instanceof m;
const r = x instanceof h;
const r = x instanceof i;
const r = <T extends G<T>>(t: T) => x instanceof t;
const r = <T extends N>(t: T) => x instanceof t;
const r = x instanceof c1;
const r = x instanceof c2;
const r = <T>(t: T & K) => x instanceof t;
const r = <T extends N>(t: T & K) => x instanceof t;
const r = <T extends K>(t: T | K) => x instanceof t;
const r = (t: {} & K) => x instanceof t;
const r = (t: K & Vector3) => x instanceof t;
const r = (t: K & N) => x instanceof t;
const r = <T extends K, U extends T>(t: U) => x instanceof t;
const r = <T extends K | N>(t: T) => x instanceof t;
const r = <T extends { k: K }>(t: T["k"]) => x instanceof t;
const r = <T extends { k: N }>(t: T["k"]) => x instanceof t;
const r = (t: W<string>) => x instanceof t;
const r = (t: W2) => x instanceof t;
const r = (t: any) => x instanceof t;
const r = <T>(t: (new () => T)) => x instanceof t;
const r = <T extends {}>(t: T & K) => x instanceof t;
const r = (t: D2) => x instanceof t;
const r = (t: D3) => x instanceof t;
const r = (t: D4) => x instanceof t;
const r = (t: D5) => x instanceof t;
const r = (t: D6) => x instanceof t;
const r = (t: D7) => x instanceof t;
const r = (t: RBXScriptSignal & K) => x instanceof t;
const r = x instanceof n && x instanceof g;
const r = x instanceof g || x instanceof n;
