enum Once { A }
enum Twice { A }
enum Twice { B = 1 }
export enum Shown { A }
export enum Shown { B = 1 }
export const enum Same { A }
const enum Same { B = 1 }
declare enum Told { A }
declare enum Told { B = 1 }
declare enum Told { C = 2 }
enum WithSpace { A }
namespace WithSpace { export const b = 1; }
enum WithTypes { A }
namespace WithTypes { export type B = 1; }
enum WithInner { A }
namespace WithInner.Deep { export const b = 1; }
enum WithType { A }
type WithType = 1;
enum WithInterface { A }
interface WithInterface {}
enum WithValue { A }
const { a: [WithValue] } = { a: [1] };
enum WithFunction { A }
function WithFunction() {}
enum WithClass { A }
class WithClass {}
enum WithImport { A }
import { a as WithImport } from "./a";
enum WithDefault { A }
import WithDefault from "./a";
enum WithAll { A }
import * as WithAll from "./a";
enum WithAlias { A }
import WithAlias = Once.A;
enum WithRequired { A }
import WithRequired = require("./a");
enum WithVar { A }
if (1 > 2) {
	for (const x of [1]) var WithVar = x;
}
enum NotWithLet { A }
{
	let NotWithLet = 1;
	enum Twice { A }
	enum Inner { A }
	enum Inner { B = 1 }
}
function f(Param: number, { Part, other: Other }: { Part: number; other: number }) {
	enum Param { A }
	enum Part { A }
	enum other { A }
	enum Other { A }
	enum f { A }
	enum Twice { A }
}
function g<Kind>() {
	enum Kind { A }
}
const h = function Named() {
	enum Named { A }
};
switch (1 as number) {
	case 1:
		enum Cased { A }
	default:
		enum Cased { B = 1 }
}
namespace Space {
	enum Twice { A }
	export enum Inside { A }
	enum Inside { B = 1 }
}
namespace Space {
	export enum Inside { C = 2 }
}
declare global {
	enum Wide { A }
	enum Wide { B = 1 }
}
declare module "other" {
	enum Far { A }
	enum Far { B = 1 }
	enum WithType { A }
}
class C {
	static {
		enum Early { A }
		enum Early { B = 1 }
	}
	m(Early: number) {
		enum Early { A }
	}
}
try {
	enum Tried { A }
} catch (Tried) {
	enum Tried { A }
}
const arrow = (Arrow: number) => {
	enum Arrow { A }
};
enum After { A }
declare const After: number;
print(f, g, h, C, arrow);
