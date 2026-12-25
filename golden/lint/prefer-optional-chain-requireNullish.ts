// rules: @typescript-eslint/prefer-optional-chain [{ "requireNullish": true }]
interface Inner { c?: string }
declare let a: { b?: Inner; sure: Inner } | undefined;
declare let sure: { b?: Inner; sure: Inner };
declare let loose: any;
declare function use(...args: Array<unknown>): void;
function all() {
	use(a && a.b, sure && sure.b, sure && sure.sure && sure.sure.c, sure && sure.b && sure.b.c, loose && loose.b, a !== undefined && a.b !== undefined, sure.sure && sure.sure.c === "a", a && a.sure.c === "a");
	use(!a || !a.b, !sure || !sure.b, a === undefined || !a.b, (a || {}).b, (sure || {}).b, (loose || {}).b, (sure.b ?? {}).c);
}
