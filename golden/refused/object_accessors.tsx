declare namespace React {
	function createElement(tag: unknown, props?: object, ...children: Array<unknown>): object;
}
// ---
const o = { get a() { return 1; }, set a(v: number) {} };
const o = { get a() { return 1; }, a: 2 };
const o = { a: 2, set a(v: number) {} }; // differs: as TypeScript 7.1 judges it
const o = { get a() { return 1; }, get a() { return 2; } };
const o = { a: 1, a: 2 };
const o = { #a: 1 };
const o = { #a() {} };
function A() { return undefined; } const e = <A.#b/>;
function A() { return undefined; } const e = <A.#b x={1}></A.#b>;
