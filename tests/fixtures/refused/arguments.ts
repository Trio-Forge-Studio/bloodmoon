// `arguments`, which TypeScript knows in every function but an arrow, and roblox-ts in none.
// ---
function f() { return arguments; }
function f() { const g = () => arguments; return g; }
class C { m() { return arguments; } }
class C { constructor() { print(arguments); } }
class C { static m() { return () => arguments; } }
const o = { m() { return arguments; } };
const o = { m: function () { return arguments; } };
const o = () => arguments;
arguments;
function f(x = arguments) { return x; }
function f() { return arguments.length; }
function f() { return arguments[0]; }
function f() { return { arguments }; }
function f() { print(...arguments); }
function f() { for (const x of arguments) print(x); }
function f() { class C { x = arguments; } return C; }
function f() { class C { static x = () => arguments; } return C; }
function f() { class C { static { arguments; } } return C; }
class C { x = arguments; }
class C { x = function () { return arguments; }; }
class C { [arguments] = 1; }
function f() { return typeof arguments; }
type T = typeof arguments;
function f() { let x: arguments; }
function f(a: typeof arguments) {}
function f() { return arguments as unknown as number[]; }
function f() { return argument; }
