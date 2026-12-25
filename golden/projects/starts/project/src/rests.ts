export const a = (x: Array<1>, ...y: [x: "y", "z"?]) => x;
export const b = (...x: [1, ...Array<2>]) => x;
export function c(...x: [1, ...y: 2[], 3]): void {}
export const d = (...x: []) => 1;
export const e = (...[a, b]: [Array<1>, b?: 2]) => a;
export const f = {} as (...x: [1, 2?]) => void;
export const g = <T extends unknown[]>(...x: [1, ...T]) => x;
export const h = (...[a, ...b]: [1, 2, 3?]) => a;
export const i = (...[a, , c]: [1, 2, 3?, ...4[]]) => a;
export const j = (...x: [y: 1, y: 2, y?: 3]) => x;
export const k = { a, b, c, m(this: string, ...x: [Array<1>, 2?]): void {} };
export const l = (...x: [1, 2] | [3]) => x;
export interface M {
	m(...x: [1, k: 2]): void;
	f: (...x: [1, k: 2]) => void;
}
export function n(call: (...x: [1, 2]) => void): (...x: [1, 2]) => void {
	return call;
}
