const a = function name() {};
const b = function () {};
const c = function* made() { yield 1; };
const e = async function later() {};
const f = function	tabbed() {};
const g = function  /* a */ spaced  () {};
const h = function
	below<T>(value: T) { return value; };
const told = function same(same: number) { return same; };
const alone = function same(same: number) {};
const written = function same(same = 1) {};
const local = function same() { const same = 1; return same; };
const bare = function same() { const same = 1; };
const unset = function same() { let same; };
const patterned = function same({ same }: { same: number }) {};
const other = function same({ same: x }: { same: number }) { return x; };
const key = function same() { return { same: 1 }.same; };
const short = function same() { const same = 1; return { same }; };
const inner = function same() { return () => { const same = 1; return same; }; };
const deeper = function same() { const same = 1; return () => same; };
const nested = function one() { return function two() { return function three() {}; }; };
const typed = function same() { type same = 1; const x: same = 1; };
const queried = function same() { const same = 1; type T = typeof same; };
const o = { method: function bar() {}, plain() {}, get x() { return 1; } };
(function called() {})();
(function called() {}());
print(function cb() {}, [function item() {}], a, b);
function declared() {}
class A { method() {} field = function filled() {}; }
export default function shown() {}
const arrow = () => {};
const nbsp = function wide() {};
print(function function_() {} as unknown);
