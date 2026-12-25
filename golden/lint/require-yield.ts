// rules: require-yield
declare function use(...args: Array<unknown>): number;

function* a() { use(1); }
function* b() {}
function* c() { yield 1; }
function* d(): Generator<number> { use(function* () { yield 1; }); }
function* e(): Generator<number> { yield* use(function* () { use(1); }) as never; }
const f = function* () { use(1); };
const g = function* named () { use(1); };
const h = { *i() { use(1); }, *["j"]() { use(1); }, k: function* () { use(1); }, *l() { yield 1; }, m() { use(1); } };
class Held {
	*n() { use(1); }
	public static *o() { use(1); }
	private readonly p = function* () { use(1); };
	public *["q"]<T>(x: T) { use(x); }
}
function * r /* here */ (x = 1) { use(x); }
function* s() { /* nothing */ }
function* t() { use(() => 1); return 1; }
use(a, b, c, d, e, f, g, h, Held, r, s, t);
export default function* () { use(1); }
