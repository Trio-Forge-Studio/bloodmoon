// rules: no-shadow-restricted-names
import Infinity, { a as undefined } from "./a";
import * as globalThis from "./b";
import eval = globalThis.c;
const NaN = 0 / 0;
export const f = (NaN: number, ...Infinity: number[]) => NaN + Infinity.size();
export function g(undefined?: number, { b: NaN = 1, ...Infinity } = {}) {
	let undefined: string;
	return undefined;
}
function h() {
	let undefined;
	return undefined;
}
function i() {
	let undefined;
	undefined = 1;
	return undefined;
}
function j() {
	let undefined, NaN;
	const Infinity: number = 1;
	for (const undefined of [1]) print(undefined);
	try {
		print(NaN, Infinity);
	} catch (undefined) {
		print(undefined);
	}
}
function NaN2() {}
class k {
	NaN = 1;
	Infinity() {}
	constructor(undefined: number, private NaN: number) {}
	set l(NaN: number) {}
	declare m: (NaN: number) => void;
}
{
	class Infinity {}
	const n = class NaN {};
	const o = function undefined() {};
	function globalThis() {}
	print(n, o, Infinity, globalThis);
}
declare function p(NaN: number): void;
declare function eval(): void;
type NaN = number;
interface q { NaN: number; r(undefined: number): void }
namespace s { export const NaN = 1; type Infinity = 2; }
declare global { const NaN: number; let Infinity: number; }
enum t { NaN, Infinity }
abstract class u { abstract v(NaN: number): void; }
type w<undefined> = undefined;
function x(NaN: number): void;
function x(Infinity: number) {}
const y = { NaN: 1, z(NaN: number) {}, set A(undefined: number) {} };
let { NaN: B, C: Infinity2 } = y as never;
var [undefined, , [NaN]] = y as never;
print(h, i, j, k, p, NaN2, s.NaN, t, u, x, y, B, Infinity2);
export type { q, w };
