// rules: @typescript-eslint/no-inferrable-types
// fixes differ: without its own type a parameter has the one its function is asked for, which may be `any`
declare function use<T extends (...args: Array<any>) => any>(f: T): T;
declare function open(f: (n?: number | string) => void): void;

export const a = use((n: number = 1) => n < 2);
open((n: number = 1) => print(n));
export const b: (n?: number) => void = function (n: number = 1) {};
export const c = ((n: number = 1) => n < 2) as (n?: number) => boolean;
export const d: { e(n?: string): void; f: Array<(n?: boolean) => void> } = { e(n: string = "") {}, f: [(n: boolean = true) => {}] };
export const g = (n: number = 1) => n < 2;
export const h = { i: (n: number = 1) => n, j: [function (n: string = "") {}], k(n: boolean = true) {} };
export function l(n: number = 1) { return n; }
export class M {
	n = (o: number = 1) => o;
	p: (o?: number) => void = (o: number = 1) => {};
	q(o: number = 1) {}
}
