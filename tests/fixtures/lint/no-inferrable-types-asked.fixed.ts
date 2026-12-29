// rules: @typescript-eslint/no-inferrable-types
// fixes differ: without its own type a parameter has the one its function is asked for, which may be `any`
declare function use<T extends (...args: Array<any>) => any>(f: T): T;
declare function open(f: (n?: number | string) => void): void;

export const a = use((n = 1) => n < 2);
open((n = 1) => print(n));
export const b: (n?: number) => void = function (n = 1) {};
export const c = ((n = 1) => n < 2) as (n?: number) => boolean;
export const d: { e(n?: string): void; f: Array<(n?: boolean) => void> } = { e(n = "") {}, f: [(n = true) => {}] };
export const g = (n = 1) => n < 2;
export const h = { i: (n = 1) => n, j: [function (n = "") {}], k(n = true) {} };
export function l(n = 1) { return n; }
export class M {
	n = (o = 1) => o;
	p: (o?: number) => void = (o = 1) => {};
	q(o = 1) {}
}
