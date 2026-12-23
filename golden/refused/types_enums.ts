enum Num { A, B, C = 10, D = "x".size() }
enum Str { A = "a", B = "b" }
enum One { A }
const enum CE { X = 1, Y = "why" }
enum Other { A, B }
declare enum DE { A, B = 1, C }
declare const num: Num;
declare const str: Str;
declare const n: number;
declare const s: string;
// ---
const a1: Num = n;
const a2: Num = 3;
const a3: Num.A = 0;
const a4: Num.A = 1; // differs: the message or its place
const a5: Str = "a"; // differs: the message or its place
const a6: Str = s; // differs: the message or its place
const a7: string = str;
const a8: number = num;
const a9: "a" = Str.A;
const b1: 10 = Num.C;
const b2: 11 = Num.C; // differs: the message or its place
const b3: Num = Other.A; // differs: the message or its place
const b4: Other = num; // differs: the message or its place
const b5: number = str; // differs: the message or its place
const b6: One = One.A;
const b7: One = 0;
const b8: One = 1; // differs: the message or its place
const b9: DE = 77;
const c1: DE.B = 77; // differs: the message or its place
Num.A = 1; // differs: the message or its place
Num.A++; // differs: the message or its place
Num["A"] = 1; // differs: the message or its place
Num = Num;
print(CE);
const c2 = CE; print(c2);
print(CE[n]);
print(CE["X"]);
print(CE.Z); // differs: the message or its place
print(Num.Z); // differs: the message or its place
print(Num["Z"]); // differs: the message or its place
print(Num[n], Num[num]);
print(Str[n]); // wording: the message
print(Str[s]); // wording: the message
print(DE[n]);
const c3: keyof typeof Num = "A";
const c4: keyof typeof Num = "Z"; // differs: the message or its place
const c5: typeof Num = Num;
const c6: typeof Num.A = Num.A;
const c7: Num.Z = 1; // differs: the message or its place
const c8: Nope.Z = 1;
const c9: CE.X = 1;
enum F1 { A = "a", B }
enum F2 { A = f, B }
enum F3 { A = "a", A = "b" } // differs: the message or its place
enum F4 { 1 = 2 }
enum F5 { A = B, B = 1 }
enum F6 { A = A }
const enum F7 { A = "x".size() }
const enum F8 { A = 1 / 0 }
const enum F9 { A = 0 / 0 }
declare enum G1 { A = "x".size() }
enum G2 { A } const enum G2 { B = 1 } // differs: the message or its place
enum G3 { A } enum G3 { B }
const G4 = 1; enum G4 { A } // differs: the message or its place
enum G5 { A } interface G5 { a: number } // differs: the message or its place
enum number { A }
print(G6.A); enum G6 { A }
print(G7.A); const enum G7 { A }
print(G8.A); declare enum G8 { A }
function g9() { return H1.A; } enum H1 { A }
enum H2 { A = s }
enum H3 { [s] = 1 }
enum H4 { A = 1, ["B"] = 2, [`C`] = 3 }
if (num === Str.A) print(1); // wording: the message
if (num === Other.A) print(1); // wording: the message
if (num === 77) print(1);
if (Num.A === Num.B) print(1);
if (num === Num.A) print(1);
if (num === 10) print(1);
if (str === "a") print(1);
if (str === "zz") print(1);
function h5(x: Other): string { switch (x) { case Other.A: return "a"; case Other.B: return "b"; } }
function h6(x: Other): string { switch (x) { case Other.A: return "a"; } }
function h7(x: One): string { switch (x) { case One.A: return "a"; } }
function h8(x: Num): string { switch (x) { case Num.A: case Num.B: case Num.C: return "a"; case Num.D: return "b"; } }
function h9(x: Other) { if (x === Other.A) return; const y: Other.B = x; print(y); }
function i1(x: Other) { if (x === Other.A) return; const y: Other.A = x; print(y); } // differs: the message or its place
function i2(x: Other) { if (x !== Other.A && x !== Other.B) { const y: never = x; print(y); } }
let i3 = Other.A; i3 = Other.B;
let i4: Other.A = Other.A; i4 = Other.B; // differs: the message or its place
const i5 = Other.A; const i6: Other.B = i5; // differs: the message or its place
const i7: Array<Other> = [Other.A, Other.B];
const i8: Array<Other.A> = [Other.A, Other.B]; // differs: the message or its place
const i9 = [Other.A]; i9.push(Other.B);
const j1 = { x: Other.A }; j1.x = Other.B;
const j2: { k: Other.A; v: number } | { k: Other.B; w: string } = { k: Other.B, w: "" };
const j3: { k: Other.A; v: number } | { k: Other.B; w: string } = { k: Other.B, v: 1 }; // differs: the message or its place
function j4(x: { k: Other.A; v: number } | { k: Other.B; w: string }) { return x.k === Other.A ? x.v : x.w.size(); }
function j5(x: { k: Other.A; v: number } | { k: Other.B; w: string }) { return x.k === Other.A ? x.w : 1; } // differs: the message or its place
function j6(x: number | Str) { if (typeIs(x, "string")) { const y: Str = x; print(y); } }
const j7: Record1 = Num; interface Record1 { A: number; B: number }
const j8: { [k: string]: string | number } = Other;
print(-num, num + 1, num < 3, num < n, str + 1, str.size());
print(str - 1);
let j9: Num<string>;
const k1: object = Num;
const k2: { A: string } = Other; // differs: the message or its place
const k3 = num || 5, k4 = str && 1;
function k5<T extends Other>(x: T): T { return x; } const k6: Other.A = k5(Other.A);
delete Num.A; // differs: the message or its place
