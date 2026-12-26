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
	use(a && a.b !== undefined, a !== undefined && a.b, a !== undefined && a.b && a.b.c, both !== undefined && both !== null && both.b, both !== null && both !== undefined && both.b != null && both.b.c);
	use(sure.b && typeof sure.b.c !== "undefined", "undefined" !== typeof sure.b && sure.b.c);
	const kept = a !== undefined && a.b;
	return kept || (a && a.b !== undefined);
}
function calls() {
	use(sure.b && sure.b.g() && sure.b.g()!.c, make() && make()!.b, sure.b && sure.b.list[next()] && sure.b.list[next()]!.c, sure.b && sure.b.list[i++] && sure.b.list[i++]!.c);
	use(sure.b && sure.b.list[(i = 1)] && sure.b.list[(i = 1)]!.c, keys[`${next()}`] && keys[`${next()}`]!.c, keys[`${i}`] && keys[`${next()}`]!.c);
	if (sure.call && sure.call() && sure.call()!.c) use(1);
}
function texts() {
	use(a && /* why */ a.b, a // why
		&& a.b, (sure && a) && a.b, (a && a.b && sure.b) && i, a && a.b!, sure.b && sure.b.g() && sure.b.g()!.g!());
	use(a && a.b !== undefined, keys[i] && keys[i + 1]!.c, keys[i - 1] && keys[i + 1]!.c, keys["a"] && keys["a"]!.g!());
}
class Base { f?(): number }
class Own extends Base { see() { return super.f && super.f(); } }
