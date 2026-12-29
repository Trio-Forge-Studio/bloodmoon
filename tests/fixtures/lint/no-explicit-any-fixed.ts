// rules: @typescript-eslint/no-explicit-any [{ "fixToUnknown": true, "ignoreRestArgs": true }]
declare const a: any, b: any[], c: Array<any>;
type Some<T extends any> = T | (any) | Map<string, any>;
export function one(...d: any[]) {}
export function two(...d: Array<any>) {}
export function three(...d: readonly any[]) {}
export function four(...d: ReadonlyArray<any>) {}
export function five(...d: (any)[]) {}
export function six(...d: any) {}
export function seven(...d: [any, any]) {}
export function eight(...d: [any?, ...any[]]) {}
export function nine(...d: [x: any]) {}
export function ten(...d: Array<any>[]) {}
export function eleven(...d: Array<any[]>) {}
export function twelve(...d: readonly Array<any>[]) {}
export function thirteen(...d: Set<any>) {}
export function fourteen(...d: any[][]) {}
export function fifteen(d: any[]) {}
export function sixteen(...d: any[] | [any]) {}
export type Sig = { (...d: any[]): any; new (...d: any[]): any; e(...d: any[]): any; f: new (...d: any[]) => (...d: any[]) => any };
export class Holder { constructor(...d: any[]) {} g(...d: any[]) {} }
export const h = (...[d]: any[]) => a, i = function (...d: any[]) { return b ?? c; };
export type { Some };
