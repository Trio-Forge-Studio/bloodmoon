// rules: @typescript-eslint/no-empty-function [{ "allow": ["arrowFunctions", "methods", "getters", "asyncFunctions", "generatorMethods", "constructors"] }]
declare function use(...args: Array<unknown>): number;
declare function mark(target: unknown, key: string, d: PropertyDescriptor): void;

function a() {}
function b() { /* fine */ }
async function c() {}
function* d() {}
async function* e() {}
const f = () => {};
const g = async () => { };
const h = function () {};
const i = function named() {};
const j = { k() {}, l: function () {}, m: () => {}, get n() {}, set n(x) {}, async o() {}, *p() {}, ["q"]() {}, ["r" + 1]() {}, 1() {}, "s t"() {} };
class Base { public constructor() {} protected z(): void {} }
class Held extends Base {
	private constructor() {}
	public static u(): void {}
	private v(): void {}
	public w = () => {};
	public static x = function () {};
	public get y(): number {}
	public set y(value: number) {}
	protected override z(): void {}
	@mark public aa(): void {}
	public async bb(): Promise<void> {}
	public cc(): void {
		// fine
	}
}
class Kept { public constructor(private readonly n: number) {} }
class Guarded { protected constructor() {} }
abstract class Loose { public abstract dd(): void; }
use(() => {}, function () {}, (() => ({})));
use(a, b, c, d, e, f, g, h, i, j, Held, Kept, Guarded, Loose);
export default function () {}
