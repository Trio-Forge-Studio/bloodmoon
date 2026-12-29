declare function print(...args: unknown[]): void;
// ---
class C6 { static { later; } } const later = 1;
print(a1); const a1 = 1;
print(a2); let a2: number | undefined;
print(a3); let a3: number;
{ print(a4); const a4 = { x: 1 }; }
a5 = 1; let a5 = 2;
a6++; let a6 = 2;
print(typeOf(a7)); const [a7] = [1];
print(a8); const { a8 } = { a8: 1 };
print(() => a9); const a9 = 1;
class B1 { static x = b1; } const b1 = 1;
class B2 { [b2]() {} } const b2 = "a";
const b2x = { [b2y]() {} }; const b2y = "a";
class B2z { [b2w] = 1; } const b2w = "a";
class B3 extends b3 {} const b3 = class {};
while (true) { print(b4); const b4 = 1; }
const b5 = b5 + 1;
const b6 = 1, b7 = b8, b8 = 2;
function f() { print(b9); const b9 = 1; }
print(c1.x); const c1 = { x: 1 };
print(c2); const c2: any = 1;
print(c3); const c3: unknown = 1;
for (const x of c4) {} const c4 = [1];
c5(); const c5 = () => 1;
print(c6 as number); let c6 = 1;
print(c7!); let c7 = 1;
print(c8); enum c8 { A }
