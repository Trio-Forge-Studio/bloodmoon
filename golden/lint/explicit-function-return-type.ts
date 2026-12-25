// rules: @typescript-eslint/explicit-function-return-type
declare function use(...args: Array<unknown>): void;
declare function mark(...args: Array<unknown>): void;
declare function takes<T>(a: T): T;
type Fn = () => number;
const key = "k";
function a() {}
export function b(c = (1)) { return c; }
export default function () { return 1; }
function d(): number { return 1; }
async function e() {}
function* f() {}
export async function /* ( */ g<T extends (a: number) => void>(a: T) {}
const h = () => 1;
const i = async () => 1;
const j = a => a;
const k = (a) => a;
const l = (a: number, b = (1),) => a;
const m = function () {};
const n = function named() {};
const o: Fn = () => 1;
const p = (() => 1) as Fn;
const q = <Fn>(() => 1);
const r = (() => 1) satisfies Fn;
use(() => 1);
use(function () {});
(() => 1)();
(function () {})();
new Set([() => 1]);
new Map(() => 1);
const s = { a: () => 1, b() {}, c: function () {}, d: { e: () => 1 }, [key]: () => 1, async f() {}, *g() {}, "h": (a: number) => a };
const t: { a: Fn; d: { e: Fn } } = { a: () => 1, d: { e: () => 1 } };
const u = { a: () => 1 } as { a: Fn };
use({ a: () => 1, b() {}, c: [() => 1] });
new Set({ a: () => 1 });
const v = () => ({ a: 1 }) as const;
const w = () => [1] as const satisfies unknown;
const x = () => () => 1;
const y = () => () => (): number => 1;
const z = () => { return () => 1; };
function aa() { return function () { return 1; }; }
function ab() { if (key) { return () => 1; } return 1; }
function ac() { if (key) { return () => 1; } return; }
function ad(): Fn { return () => 1; }
function ae(): Fn { return () => { return () => 1; }; }
function af(): unknown { const inner = () => 1; return { a: () => 1, b() {}, c: () => { return 1; } }; }
const ag: Fn = () => { return () => 1; };
const ah = (a = () => 1): void => {};
const ai = (a: Fn = () => 1): void => {};
const { aj = () => 1 } = { aj: undefined };
const ak = [() => 1];
const al = key ? () => 1 : () => 2;
const am = takes(() => { return () => 1; });
const an = void (() => 1);
let ao: Fn;
ao = () => 1;
const ap = { get a() { return 1; }, set a(b) {} };
use({ get a() { return 1; }, b: { c() {} } });
class A {
	constructor() {}
	a() {}
	b(): void {}
	static async c() {}
	@mark d() {}
	@mark e = () => 1;
	f: Fn = () => 1;
	g = function () {};
	get h() { return 1; }
	set h(a) {}
	["i"]() {}
	#j() {}
	k = { a: () => 1 };
	l: unknown = { a: () => 1 };
	m<T extends () => void>(a: T) {}
	n?() {}
	private o = async (a: number) => a;
	abstract p();
	accessor q = () => 1;
	r(): Fn { return () => 1; }
	s(a: string);
	s(a: unknown) {}
}
namespace N { export function a() {} }
