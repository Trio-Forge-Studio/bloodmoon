// A namespace that is only declared can list what it exports.
declare namespace Lib {
	const hidden: number;
	type Text = string;
	interface Shape { x: number }
	namespace Inner { const deep: boolean; }
	export { hidden as shown, Text as Words, Shape, Inner };
}
declare namespace Lib {
	const more: string;
}
export const a = Lib.shown;
export const b: Lib.Words = "x";
export const c: Lib.Shape = { x: Lib.shown };
export const d = Lib.Inner.deep;
export const e = Lib.more;
