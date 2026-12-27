interface G<T> extends Vector3 { (a?: number): string; t: T }
interface N extends Vector3 { (a?: number): string }
interface M extends G<number> { m: 1 }
interface Empty {}
interface C1 extends Empty { (a?: number): string }
interface K { (a?: number): string; k: 1 }
declare function may(): number | undefined;
export const a1 = (t: G<string>) => t(may());
export const a2 = (t: N) => t(may());
export const a3 = (t: M) => t(may());
export const a4 = (t: C1) => t(may());
export const a5 = (t: K) => t(may());
export const a6 = (t: RBXScriptSignal & K) => t(may());
export const a7 = (t: K & N) => t(may());
export const a8 = <T extends N>(t: T) => t(may());
export const a9 = (t?: N) => t?.(may());
export const b1 = <T extends K>(t: T) => t(may());
export const b2 = <T>(t: T & K) => t(may());
export const b3 = (t: { of: N; own: K; on: G<number> }) => [t.of(may()), t.own(may()), t.on(may())];
export const b4 = (part: Part) => print(part.FindFirstChild("a"), math.abs(may()!), tostring(may()));
export const b5 = (t: typeof print, u: typeof print & K, v?: typeof print) => [t(may()), u(may()), v?.(may())];
