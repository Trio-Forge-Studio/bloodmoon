declare const o: { a: number };
// ---
let v = { a: {} }; v = { a: { x: 1 } };
function f(v = { a: {} }) {} f({ a: { x: 1 } });
function f({ a } = { a: {} }) { return a; } f({ a: { x: 1 } });
function f({ a: { x = 0 } } = { a: {} }) { return x; } f({ a: { x: 1 } });
function f({ a: { x = 0 } } = { a: {} }) { return x; } const w = { a: { x: 1 } }; f(w);
function f({ a: {} } = { a: {} }) { return 1; } f({ a: { x: 1 } });
function f({ a: { x } } = { a: { x: 1 } }) { return x; } f({ a: { x: 1, y: 1 } });
function f({ a: { x = 0 } = {} } = {}) { return x; } f({}); f({ a: {} }); f({ a: { x: 1 } }); f();
function f({ a: { x = 0 } = {} } = { a: {} }) { return x; } f({});
function f({ a = 1 } = { a: 1 }) { return a; } f({});
function f({ a = 1, b } = { a: 1, b: 2 }) { return a + b; } f({ b: 1 });
function f([a = 1] = [1]) { return a; } f([]);
function f([a = 1, b = 2] = [1]) { return a; } f([]); f([1]); f([1, 2]);
const { a = 1 } = { a: 1 }; print(a);
let a: number; ({ a = 1 } = { a: 1 }); print(a);
function f({ a: { x = 0, y } } = { a: { y: 1 } }) { return x + y; } f({ a: { x: 1, y: 2 } }); f({ a: { y: 2 } });
function f({ a: { x = 0 } }) { return x; } f({ a: { x: 1 } }); f({ a: {} });
function f({ a = 1, ...r } = { a: 1, b: 2 }) { return r.b; } f({ b: 1 });
function f({ a = 1, ...r } = { a: 1, b: 2, c: [1] }) { return r.c; } f({ b: 1, c: [] });
function f({ a, b } = {}) { return a; }
function f({ a, b } = { a: 1 }) { return a; }
function f({ a, b } = { a: 1, c: 1 }) { return a; }
function f({ a, b = 2 } = { a: 1 }) { return a; } f({ a: 1 }); f({ a: 1, b: 1 }); f({ a: 1, b: "" });
class C { constructor({ a = 1 } = { a: 2 }) { print(a); } } new C({}); new C();
const f = ({ a = 1 } = { a: 2 }) => a; f({}); f(); f({ a: "" });
const f = ({ a = 1, b } = { a: 2, b: 1 }) => a; f({}); // wording: an optional member of a literal
function f({ a = undefined } = { a: undefined }) { return a; } f({ a: 1 });
function f({ a = [] } = { a: [1] }) { return a; } f({ a: [1] }); f({});
function f({ a = {} } = { a: { x: 1 } }) { return a; } f({ a: {} }); f({});
function f({ a: { b = 1 } } = { a: { b: 1 } }) { return b; } f({ a: {} });
function f({ [("a" as const)]: x = 1 } = { a: 1 }) { return x; } f({});
const k = "a"; function f({ [k]: x = 1 } = { a: 1 }) { return x; } f({});
const { a = 1 } = { a: 1 } ; const { b = 1 } = { b: "" }; print(a, b);
const { a = 1, b } = { a: "", b: 2 }; const z: string = a;
let a: number | string; let b: number; ({ a = 1, b } = { a: "", b: 2 }); print(a, b);
let a: number; let b: number; ({ a = 1, b } = { b: 2 }); print(a, b);
for (const { a = 1 } of [{ a: 1 }, {}]) print(a);
