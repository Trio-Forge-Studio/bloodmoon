const a = function() {};
const b = function () {};
const c = function*() { yield 1; };
const e = async function() {};
const f = function() {};
const g = function  /* a */  () {};
const h = function
<T>(value: T) { return value; };
const told = function same(same: number) { return same; };
const alone = function(same: number) {};
const written = function same(same = 1) {};
const local = function same() { const same = 1; return same; };
const bare = function same() { const same = 1; };
const unset = function() { let same; };
const patterned = function({ same }: { same: number }) {};
const other = function({ same: x }: { same: number }) { return x; };
const key = function() { return { same: 1 }.same; };
const short = function same() { const same = 1; return { same }; };
const inner = function() { return () => { const same = 1; return same; }; };
const deeper = function same() { const same = 1; return () => same; };
const nested = function() { return function() { return function() {}; }; };
const typed = function same() { type same = 1; const x: same = 1; };
const queried = function same() { const same = 1; type T = typeof same; };
const o = { method: function() {}, plain() {}, get x() { return 1; } };
(function() {})();
(function() {}());
print(function() {}, [function() {}], a, b);
function declared() {}
class A { method() {} field = function() {}; }
export default function shown() {}
const arrow = () => {};
const nbsp = function() {};
print(function() {} as unknown);
