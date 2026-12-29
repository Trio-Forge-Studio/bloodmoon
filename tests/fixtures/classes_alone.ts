// Declarations that stand where a block would. TypeScript 7.1 refuses a class there.
declare const go: boolean;
if (go) enum E1 { A, B } else enum E2 { C }
if (go) function f1() { return 1; }
print(f1());
function g() { return h(); if (go) function h() { return 1; } }
