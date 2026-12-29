const inner = { q: 1 };
export const pub = { p: inner };
class K { a = 1; }
export class Kp { b = 1; }
enum En { A, B }
export enum Ep { A, B }
function fn(x: number) { return x; }
export function fp(x: number) { return x; }
const arrow = (x: number) => x;
const un = 1 as number | string;
const lit = "a" as const;
namespace Sp { export const v = 1 as number; }
export const r1 = {} as { a: (typeof inner)[]; b: typeof inner | undefined; c: typeof inner["q"]; d: keyof typeof inner; e: readonly (typeof inner)[]; f?: typeof inner; g: (typeof inner) };
export const r2 = {} as { a: (typeof arrow)[]; b: typeof arrow | undefined; c: typeof arrow; d: [typeof arrow, x: typeof arrow, ...(typeof arrow)[]]; e: [q?: typeof arrow]; f: [(typeof un)?]; g?: typeof arrow };
export const r3 = {} as { a: (typeof un)[]; b: typeof un | undefined; c: typeof un & {}; d: typeof lit; e: `${typeof lit}x`; f?: typeof un; g: typeof lit | 1 };
export const r4 = {} as { a: typeof pub; b: typeof Kp; e: typeof Ep; f: typeof fp; g: typeof Ep.A };
export const r5 = {} as { a(x: typeof inner): typeof inner; b: (x: typeof inner) => typeof arrow; c: new (x: typeof inner) => typeof inner; d: Pick<typeof inner, "q">; e: { [K in keyof typeof inner]: (typeof inner)[K] }; f: Array<typeof inner> };
export const r6 = {} as { a: typeof Sp.v; b: typeof pub.p };
export const r7 = {} as { a: typeof K };
export const r8 = {} as { a: typeof En };
export const r9 = {} as { a: typeof fn };
export const r10 = {} as { a: typeof En.A };
export interface Ri { a: typeof inner }
export type Rt = { a: typeof inner };
export function rf(x: typeof inner, y = {} as typeof inner): { z: typeof inner } { return { z: x }; }
export const r11 = { fn, a: [fn], b: fn as typeof fn | undefined };
function twice(x: number): number;
function twice(x: string): string;
function twice(x: unknown) { return x as never; }
export const r12 = { twice };
const listed = { q: 1 };
class Listed { a = 1; }
export { listed as l1, listed as l2, Listed as L1, Listed as L2, Listed };
export const r13 = {} as { a: typeof listed; b: typeof Listed; c: Listed };
