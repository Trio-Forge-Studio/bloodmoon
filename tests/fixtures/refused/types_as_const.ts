declare let n: number;
declare const s: string;
enum E { A }
const o = { a: 1, b: [1, 2], c: { d: "x" }, f() {} } as const;
const t = [1, "a"] as const;
type Dir = "l" | "r";
// ---
n as const; // wording: as TypeScript 7.1 says it
print(s as const); // wording: as TypeScript 7.1 says it
print((1 + 2) as const); // wording: as TypeScript 7.1 says it
print((n > 1 ? 1 : 2) as const); // wording: as TypeScript 7.1 says it
print(E.A as const);
print(E["A"] as const);
print(-1 as const, (("x")) as const, `a${n}` as const, true as const);
print(undefined as const); // wording: as TypeScript 7.1 says it
print(!true as const); // wording: as TypeScript 7.1 says it
print(f1() as const); function f1() { return 1; } // wording: as TypeScript 7.1 says it
print((() => 1) as const); // wording: as TypeScript 7.1 says it
o.a = 1;
o["a"] = 1;
o.b[0] = 1;
o.b.push(1);
o.c.d = "x";
o.c = { d: "x" };
o.f = () => {};
t[0] = 1;
t[1] = "a";
t.push(1);
print(t[2]);
print(t["2"]);
const m1: number[] = t;
const m2: readonly (number | string)[] = t; print(m2);
const m3: [number, string] = t;
const m4: readonly [number, string] = t; print(m4);
const m5: { a: number } = o; print(m5);
const m6: { b: number[] } = o;
const m7: { c: { d: "y" } } = o;
let v1 = "x" as const; v1 = "y";
let v2 = { a: "x" as const }; v2.a = "x"; print(v2);
let v3 = { a: "x" as const }; v3.a = "y";
const c1 = { ...o }; c1.a = 1; print(c1);
const c2 = { ...o }; c2.a = 2;
const { a: a1 } = o; const b1: 1 = a1; print(b1);
const r1 = { d: "u" } satisfies { d: Dir };
const r2 = { d: "l", e: 1 } satisfies { d: Dir };
const r3 = { d: "l" } satisfies { d: Dir; e: number }; // differs: as TypeScript 7.1 judges it
const r4 = { d: "l" } satisfies { d: Dir }; const d4: "l" = r4.d; print(d4);
const r5 = { d: "l" } satisfies { d: string }; const d5: "l" = r5.d;
const r6 = 1 satisfies string;
const r7 = [1, "a"] satisfies number[];
const r8 = [1, 2] satisfies [number, number]; print(r8[2]);
const r9 = ((x) => x.size()) satisfies (x: string) => number; print(r9("a"));
const s1 = ((x) => x.size()) satisfies (x: string) => string;
const s2 = "a" satisfies Dir;
const s3 = { a: { b: 1 } } satisfies { a: { b: string } };
const s4 = [{ d: "l" }, { d: "x" }] satisfies { d: Dir }[];
const s5 = {} satisfies { [k: string]: number }; print(s5.z);
const s6 = { a: 1 } satisfies { [k: string]: number }; print(s6.a, s6.b);
const s7 = (n satisfies number) satisfies string;
let s8 = "l" satisfies Dir; s8 = "r"; print(s8);
const s9 = { a: 1 } as const satisfies { a: 2 };
const q1 = "l" as "x" as const; // wording: as TypeScript 7.1 says it
const q2 = `${s}` satisfies `${string}`; print(q2);
const q3: `a${number}` = `a${n}`; print(q3);
const q4: `a${number}` = `a${s}`;
const q5: `a${number}` = `b${n}`;
const q6: "ab" = `a${"b"}`; print(q6);
const q7: "ab" = `a${s}`;
const z1: { a: number } = { a: 1, b: 2 } as const;
const z2: { a: number }[] = [{ a: 1, b: 2 }];
const z3: readonly { a: number }[] = [{ a: 1, b: 2 }] as const;
const z4 = { a: 1, b: 2 } satisfies { a: number } | { b: string };
