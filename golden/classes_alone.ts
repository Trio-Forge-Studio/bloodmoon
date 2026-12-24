export {};
// Declarations that stand where a block would.
declare const go: boolean;
if (go) class A1 { x = 1; }
print(new A1().x);
if (go) class A2 { x = 1; } else class B2 extends A1 { y = 2; }
while (go) class A3 { static s = 1; }
for (const x of [1, 2]) class A4 { v = x; }
for (let i = 0; i < 2; i++) class A5 { v = i; }
if (go) enum E1 { A, B } else enum E2 { C }
if (go) function f1() { return 1; }
print(f1());
function g() { return h(); if (go) function h() { return 1; } }
do class A6 { x = 1; } while (go);
function f2() { if (go) class A { m() { return new A(); } } else print("x"); return 1; }
f2();
for (const [a, b] of pairs({ x: 1 })) class A7 { v = b; k = a; }
