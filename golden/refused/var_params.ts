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
