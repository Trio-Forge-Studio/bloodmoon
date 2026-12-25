import { viaInner, mk, T, acc, clsAcc } from "./shapes";
import * as A from "./shapes";
export const b1 = viaInner;
export const b2 = mk();
export const b3 = {} as T;
export const b4 = { ...acc };
export function b10() { return { ...acc, k: 1 }; }
export const b12 = {} as A.Two<A.Acc>;
export const b13 = {} as { [K in keyof A.Acc]?: A.Acc[K] };
export const b14 = {} as Pick<A.Acc, "g">;
export const b15 = acc;
export const b16 = { ...clsAcc };
export const b18 = (() => { interface L { get g(): number; set g(v: number); get only(): string; set w(v: 1); } return { ...({} as L) }; })();
export const b20 = {} as { get g(): number; set g(v: number); get only(): string; set w(v: 1) };
