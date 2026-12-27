// Namespaces with a dotted name, whose declarations use names from around them.
function made() { return { n: 1 }; }
interface Rec { n: number }
export namespace N.M {
	export function f({ n } = made()) { return n; }
	export const g = made;
	export class K { r?: Rec; k = new Own(); }
	class Own { a = 1; }
}
export namespace P.Q.R {
	export const x = 1;
	export type T = Rec;
	export const z: T = { n: 1 };
}
namespace Hidden.Deep { export class C { c = 1; } }
export const c = new Hidden.Deep.C();
export namespace P.Q { export const again = R.x; export const c2 = new Hidden.Deep.C(); }
