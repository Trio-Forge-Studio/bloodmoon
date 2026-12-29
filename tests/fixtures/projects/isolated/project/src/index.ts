import { Small, Big, K, L, n, C, N, Types, Consts } from "./lib";
import type { K as OnlyType } from "./lib";
export type { K, L } from "./lib";
export { Small, Big } from "./lib";
export { type K as Same, C as Other } from "./lib";
export * as all from "./lib";
const k: K = { k: Big.A };
const l: L = Small.B;
const m: OnlyType = { k: Big.C };
const t: Types.T = Consts.E.A;
const x = N.In.X;
print(Small.A, k, l, m, t, x, n, new C());
const enum Own {
	A = 3,
	B,
}
export const enum Shown {
	A = Own.B,
}
print(Own.A, Own["B"], Shown.A);
export { Own };
export default Small;
