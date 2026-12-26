// rules: @typescript-eslint/prefer-optional-chain
// fixes differ: the real rule's change what the program does
interface Inner { c?: { d: number }; f(): number; g(): Inner | undefined; list: Array<Inner | undefined> }
interface Outer { b?: Inner; call?: () => Inner | undefined }
declare let a: Outer | undefined;
declare let sure: Outer;
declare let both: { b: { c: string } | null | undefined } | null | undefined;
declare let i: number;
declare const keys: Record<string, Inner | undefined>;
declare function next(): number;
declare function make(): Outer | undefined;
declare function use(...args: Array<unknown>): void;
function values() {
	use(a?.b !== undefined, a?.b, a?.b?.c, both?.b, both !== null && both !== undefined && both.b != null && both.b.c);
	use(typeof sure.b?.c !== "undefined", sure.b?.c);
	const kept = a?.b;
	return kept || (a?.b !== undefined);
}
function calls() {
	use(sure.b?.g()?.c, make()?.b, sure.b?.list[next()]?.c, sure.b?.list[i++] && sure.b.list[i++]!.c);
	use(sure.b?.list[i = 1] && sure.b.list[(i = 1)]!.c, keys[`${next()}`]?.c, keys[`${i}`]?.c);
	if (sure.call?.()?.c) use(1);
}
function texts() {
	use(a?.b, a?.b, (sure && a?.b, a?.b, a?.b, sure.b?.g()?.g());
	use(a?.b !== undefined, keys[i] && keys[i + 1]!.c, keys[i - 1]?.c, keys["a"]?.g());
}
class Base { f?(): number }
class Own extends Base { see() { return super.f?.(); } }
