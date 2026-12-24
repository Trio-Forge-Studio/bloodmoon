// rules: @typescript-eslint/no-explicit-any [{ "fixToUnknown": true, "ignoreRestArgs": true }]
declare const a: unknown, b: unknown[], c: Array<unknown>;
type Some<T extends unknown> = T | (unknown) | Map<string, unknown>;
export function one(...d: any[]) {}
export function two(...d: Array<any>) {}
export function three(...d: readonly any[]) {}
export function four(...d: ReadonlyArray<any>) {}
export function five(...d: (any)[]) {}
export function six(...d: unknown[]) {}
export function seven(...d: [any, any]) {}
export function eight(...d: [unknown?, ...unknown[]]) {}
export function nine(...d: [x: unknown]) {}
export function ten(...d: Array<unknown>[]) {}
export function eleven(...d: Array<unknown[]>) {}
export function twelve(...d: readonly Array<unknown>[]) {}
export function thirteen(...d: Set<unknown>) {}
export function fourteen(...d: unknown[][]) {}
export function fifteen(d: unknown[]) {}
export function sixteen(...d: unknown[] | [unknown]) {}
export type Sig = { (...d: any[]): unknown; new (...d: any[]): unknown; e(...d: any[]): unknown; f: new (...d: any[]) => (...d: any[]) => unknown };
export class Holder { constructor(...d: any[]) {} g(...d: any[]) {} }
export const h = (...[d]: any[]) => a, i = function (...d: any[]) { return b ?? c; };
export type { Some };
