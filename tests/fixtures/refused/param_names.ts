declare const n: number;
declare const numbers: number[];
// ---
function f(a = b2, b2 = 1) {}
function f(a = a) {}
function f(a: number = a) {}
function f(a = (() => b2)(), b2 = 1) {}
function f(a = (function () { return b2; })(), b2 = 1) {}
function f({ x } = b2, b2 = { x: 1 }) {}
function f({ x = b2 }: { x?: number }, b2 = 1) {}
function f({ x = x }: { x?: number }) {}
function f({ x = y2, y2 }: { x?: number, y2: number }) {}
function f({ [k2]: x }: Record<string, number>, k2 = "a") {}
function f({ x: { y2 = x3 } , x3 }: { x: { y2?: number }, x3: number }) {}
function f({ x } = x) {}
function f({ x } = { x: x }) {}
function f([p = q, q] = [1, 2]) {}
function f(a = class { static p = b2; }, b2 = 1) {}
function f(a = { get: b2 }, b2 = 1) {}
function f(a = n, n = 1) {}
const f = (a = b2, b2 = 1) => a;
class C { m(a = b2, b2 = 1) {} }
class C { constructor(a = b2, b2 = 1) {} }
function f(a = inner) { const inner = 1; }
const f = function (a = (b3 = a3, a3 = 1) => b3) {};
function f(a = b2 as unknown as typeof c3, b2 = 1, c3 = 2) {}
function f(...[a = b2, b2]: [number?, number?]) {}
function f(a = a) {}
const f = (a = a) => 1;
function f(a = a + 1) {}
function f(a = [a]) {}
function f(a: number = a) {}
function f(a = b, b = a) {}
function f({ x = x }) {}
function f({ x } = x) {}
function f({ x } = { x }) {}
function f([p] = [p]) {}
class C { m(a = a) {} }
function f(a: number | undefined = a) {}
function f({ x: { z = z } }: { x: { z?: number } }) {}
function f() { print(arguments); }
function f() { print(arguments[0]); }
function f() { print(arguments.length); }
function f() { for (const x of arguments) {} }
const f = () => { print(arguments); };
print(arguments);
function f() { const g2 = () => arguments; }
class C { m() { return arguments; } }
class C { p = arguments; }
class C { static { print(arguments); } }
class C { p = () => arguments; }
class C { p = function () { return arguments; }; }
class C { constructor() { print(arguments); } }
class C { get g() { return arguments; } }
const x = { m() { return arguments; } };
function f() { arguments = 1; }
function f() { arguments = {}; }
function f() { let arguments = 1; }
function f(arguments: number) { return arguments; }
function f() { const x = arguments as unknown as () => number; }
function f() { const x = { arguments }; }
function f() { return typeof arguments; }
function f(a = arguments) {}
function f() { { const arguments = 1; print(arguments); } }
function f() { const [x] = arguments; }
function f() { print(...arguments); }
function f() { arguments++; }
const arguments = 1;
let arguments = [1]; print(arguments);
for (let end = 0; end < 1; end++) {} // missed: roblox-ts crashes, and here it goes by another name
for (let end = 0; ; ) {} // missed: it goes by another name in Luau
for (let and = n; and < 1; and++) {} // missed: it goes by another name in Luau
for (let { end } = { end: 1 }; end < 1; end++) {} // missed: it goes by another name in Luau
for (let i = 0, end = 3; i < end; i++) {} // missed: it goes by another name in Luau
for (let i = 0, next = 3; i < next; i++) {} // missed: it goes by another name in Luau
for (const end of numbers) {} // missed: it goes by another name in Luau
for (let end = 0; end < 3; end++) { print(() => end); } // missed: roblox-ts crashes, and here it goes by another name
