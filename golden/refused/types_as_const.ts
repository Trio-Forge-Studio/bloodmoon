declare let n: number;
declare const s: string;
enum E { A }
const o = { a: 1, b: [1, 2], c: { d: "x" }, f() {} } as const;
const t = [1, "a"] as const;
type Dir = "l" | "r";
// ---
n as const;
print(s as const);
print((1 + 2) as const);
print((n > 1 ? 1 : 2) as const);
print(E.A as const);
print(E["A"] as const);
print(-1 as const, (("x")) as const, `a${n}` as const, true as const);
print(undefined as const);
print(!true as const);
print(f1() as const); function f1() { return 1; }
print((() => 1) as const);
o.a = 1; // differs: the message or its place
o["a"] = 1; // differs: the message or its place
o.b[0] = 1; // differs: the message or its place
o.b.push(1); // differs: the message or its place
o.c.d = "x"; // differs: the message or its place
o.c = { d: "x" }; // differs: the message or its place
o.f = () => {}; // differs: the message or its place
t[0] = 1; // differs: the message or its place
t[1] = "a"; // differs: the message or its place
t.push(1); // differs: the message or its place
print(t[2]);
print(t["2"]);
const m1: number[] = t; // differs: the message or its place
const m2: readonly (number | string)[] = t; print(m2);
const m3: [number, string] = t; // differs: the message or its place
const m4: readonly [number, string] = t; print(m4);
const m5: { a: number } = o; print(m5);
const m6: { b: number[] } = o; // differs: the message or its place
const m7: { c: { d: "y" } } = o; // differs: the message or its place
let v1 = "x" as const; v1 = "y"; // differs: the message or its place
let v2 = { a: "x" as const }; v2.a = "x"; print(v2);
let v3 = { a: "x" as const }; v3.a = "y"; // differs: the message or its place
const c1 = { ...o }; c1.a = 1; print(c1);
const c2 = { ...o }; c2.a = 2; // differs: the message or its place
const { a: a1 } = o; const b1: 1 = a1; print(b1);
const r1 = { d: "u" } satisfies { d: Dir }; // differs: the message or its place
const r2 = { d: "l", e: 1 } satisfies { d: Dir }; // wording: the message
const r3 = { d: "l" } satisfies { d: Dir; e: number }; // wording: the message
const r4 = { d: "l" } satisfies { d: Dir }; const d4: "l" = r4.d; print(d4);
const r5 = { d: "l" } satisfies { d: string }; const d5: "l" = r5.d; // differs: the message or its place
const r6 = 1 satisfies string;
const r7 = [1, "a"] satisfies number[]; // differs: the message or its place
const r8 = [1, 2] satisfies [number, number]; print(r8[2]);
const r9 = ((x) => x.size()) satisfies (x: string) => number; print(r9("a"));
const s1 = ((x) => x.size()) satisfies (x: string) => string; // differs: the message or its place
const s2 = "a" satisfies Dir; // wording: the message
const s3 = { a: { b: 1 } } satisfies { a: { b: string } }; // differs: the message or its place
const s4 = [{ d: "l" }, { d: "x" }] satisfies { d: Dir }[]; // differs: the message or its place
const s5 = {} satisfies { [k: string]: number }; print(s5.z); // differs: the message or its place
const s6 = { a: 1 } satisfies { [k: string]: number }; print(s6.a, s6.b); // differs: the message or its place
const s7 = (n satisfies number) satisfies string;
let s8 = "l" satisfies Dir; s8 = "r"; print(s8);
const s9 = { a: 1 } as const satisfies { a: 2 }; // differs: the message or its place
const q1 = "l" as "x" as const;
const q2 = `${s}` satisfies `${string}`; print(q2);
const q3: `a${number}` = `a${n}`; print(q3);
const q4: `a${number}` = `a${s}`; // differs: the message or its place
const q5: `a${number}` = `b${n}`; // differs: the message or its place
const q6: "ab" = `a${"b"}`; print(q6);
const q7: "ab" = `a${s}`; // differs: the message or its place
const z1: { a: number } = { a: 1, b: 2 } as const; // wording: the message
const z2: { a: number }[] = [{ a: 1, b: 2 }]; // wording: the message
const z3: readonly { a: number }[] = [{ a: 1, b: 2 }] as const; // wording: the message
const z4 = { a: 1, b: 2 } satisfies { a: number } | { b: string }; // differs: the message or its place
