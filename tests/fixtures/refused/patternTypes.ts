// Parameters that are patterns, with no type but what their defaults say.
export {};
declare const n: number, s: string, b: boolean, u: number | string;
let i;
// ---
function f({ a = 1, b: { c = "x" } }) { const t: 1 = c; return a; } const x: 1 = f;
function f([a = 1, [b = "x"]]) { return b; } const x: 1 = f;
function f([a = 1, , b = 2]) { return b; } const x: 1 = f;
function f({ a = 1, ...rest }) { return rest; } const x: 1 = f;
function f([a = 1, ...rest]) { return rest; } const x: 1 = f;
function f([a = 1, , b = 2]) { return b; } print(f);
function f({}) { return 1; } const x: 1 = f;
function f([]) { return 1; } const x: 1 = f;
const x: 1 = ({ a = 1, b = [1] }) => a;
function f({ a = 1, b: { c = "x" } }) { return a; } f({ b: {} }); f({}); f({ a: "", b: { c: 1 } }); // differs: as TypeScript 7.1 judges it
class K { constructor({ a = 1 }) { const t: 1 = a; } m({ a = 1 }) { return a; } } const x: 1 = K, y: 1 = new K({}).m;
function f({ ...rest }) { print(rest.a); return rest; } const x: 1 = f;
function f({ ...rest } = {}) { print(rest.a); } print(f);
const { p } = n; print(p);
const { p } = s; print(p);
const { p } = b; print(p);
const { p } = u; print(p);
({ i } = 5); print(i);
const f = ({ g }: string, { h }: 5) => [g, h]; print(f);
