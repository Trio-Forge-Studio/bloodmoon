export {};
// ---
function f(x: number) { print(x); var x: number; }
function f(x: number) { print(x); var x = 1; const n: string = x; }
function f(x: number) { if (x > 1) { print(x); } var x: string; }
function f({ x }: { x: number }) { print(x); var x: number; }
function f({ x }: { x: number }) { print(x); var { x } = { x: "a" }; }
function f(x: number) { const g = () => { print(x); }; var x: number; var x: number; return g; }
function f(x: number) { print(x); { var x: number; } }
function f(x: number) { print(x); for (var x = 1; x < 3; x++) {} }
function f(x: number) { print(x); let x = 1; }
function f(x: number) { print(x); const x = "a"; const n: string = x; }
function f(x: number) { print(x); function x() {} }
function f(x: number) { print(x); class x {} }
function f(x: number) { print(x); enum x { A } }
function f(x?: number) { var x: number | undefined; const n: number = x; }
class A { constructor(public x: number) { var x: number; print(x); } }
const f = (x: number) => { var x: number; return x; };
function f({ x }: { x: number }) { print(x); var { x } = { x: 2 }; const n: string = x; }
function f(x: number) { print(x); var [x] = ["a"]; const n: string = x; }
function f(x: number) { print(x); var { x = 1 } = { x: "a" } as { x?: string }; }
function f(x: number) { print(x); var { ...x } = { x: "a" }; }
function f(x: number) { print(x); var { a: { x } } = { a: { x: "a" } }; }
function f(x: number) { print(x); var { y, x } = { x: "a", y: 1 }; const n: string = y; }
function f() { var x = 1; var { x } = { x: "a" }; const n: string = x; }
function f() { var { x } = { x: "a" }; var x = 1; const n: number = x; }
function f() { var { x } = { x: "a" }; var { x } = { x: 1 }; const n: number = x; }
function f() { var x; var { x } = { x: "a" }; const n: number = x; }
function f(x: number) { print(x); var { x } = {} as any; const n: string = x; }
function f() { var { a: x, b: x } = { a: 1, b: "b" }; const n: string = x; }
