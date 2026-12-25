// `string & {}` stays what it is: neither `string` nor what stands beside it in a union.
export {};
type Name = "a" | (string & {}); type Size = 1 | (number & {}); type Open = string & {}; type Hollow = {};
declare const name: Name; declare const size: Size; declare const open: Open; declare const text: string; declare const num: number;
interface Brand { readonly brand: 1 }
// ---
const missing: Record<Name, number> = {};
const missing: Record<Name, number> = { a: 1 }; const more: Record<Name, number> = { a: 1, b: 2 }; more.c = 1; more.d; more.d.e;
const missing: { [K in Name]?: K } = {}; const x: 1 = missing.a; const y: 1 = missing.b; const z: 1 = missing[name];
const missing: { [K in Open]: K } = {}; const x: 1 = missing.a; const y: 1 = missing[open]; const z: 1 = missing;
const missing: { [K in Size]: K } = {}; const all: { [K in Size]: K } = { 1: 1, 2: 2 }; const y: 1 = all[size];
const missing: { [key: Open]: number } = {}; missing.a = "a"; missing[open] = "a"; missing[name] = "a"; missing[1] = 2; const z: 1 = missing;
interface I { [key: Name]: number }
interface I { [key: number & {}]: number; a: string } declare const i: I; const x: 1 = i[size];
if (name === "a") { const a: "a" = name; } else { const a: "a" = name; }
if (name !== "a") { const a: "b" = name; } if (name === "b") { const a: "b" = name; } if (name === text) { const a: "b" = name; }
if (text === name) { const a: "b" = text; } if (open === "a") { const a: "b" = open; } if (size === 1) { const a: 2 = size; } if (size === 2) { const a: 3 = size; }
switch (name) { case "a": { const a: "b" = name; break; } case "c": { const a: "b" = name; break; } default: { const a: "b" = name; } } // wording: a union that narrowing gives back loses its name
switch (size) { case 1: { const a: 2 = size; break; } default: { const a: 2 = size; } } // wording: a union that narrowing gives back loses its name
if (name) { const a: 1 = name; } else { const a: 1 = name; } if (size) { const a: 1 = size; } else { const a: 1 = size; } if (!open) { const a: 1 = open; }
if (typeIs(name, "string")) { const a: 1 = name; } else { const a: 1 = name; } if (typeIs(name, "number")) { const a: 1 = name; } // wording: a union that narrowing gives back loses its name
if (typeOf(name) === "string") { const a: 1 = name; } else { const a: 1 = name; }
declare const mixed: Name | Size | undefined; if (typeIs(mixed, "string")) { const a: 1 = mixed; } else { const a: 1 = mixed; } // wording: a union that narrowing gives back loses its name
declare const mixed: Name | Size | undefined; if (mixed) { const a: false = mixed; } else { const a: false = mixed; } const a: false = mixed ?? true; const b: false = mixed!; // wording: a union that narrowing gives back loses its name
const a: Open = text; const b: string = open; const c: Name = text; const d: string = name; const e: Open = "a"; const f: Open = 1;
const a: Name = 1; const b: Size = "a"; const c: Open = undefined; const d: Name = {}; const e: Open = {}; const f: "a" = open; const g: Brand = open; // wording: 'String', the interface TypeScript reads the text by
const a: Name[] = [1]; const b: { n: Name } = { n: 1 }; const c: () => Name = () => 1; const d: Name | undefined = 1; const e: Name | false = 1; 
let a = name; a = 1; let b = open; b = 1; const c = open; const d: 1 = c; let e = [name]; const f: 1 = e; const g: 1 = { name, open }; let h = { name }; h.name = "b"; h.name = 1;
const a: 1 = name + "a"; const b: 1 = open + 1; const c: 1 = size + 1; const d: 1 = size + size; const e: 1 = open + open; const f: 1 = size + open; const g: 1 = -size;
const a: 1 = size - 1; const b: 1 = name - 1; const c: 1 = name < open; const d: 1 = name < 1; let e = size; e++; const f: 1 = e; e += 1; const g: 1 = e; e = open;
let e: number & {} = 1; e++; e += 1; e -= 2; let f: Open = "a"; f += "b"; f += 1; const g: 1 = e; const h: 1 = f; e = "a"; f = 1;
const a: 1 = name === 1; const b: 1 = open === 1; const c: 1 = size === "a"; const d: 1 = open === size; const e: 1 = name === undefined;
const a: `x${Open}` = "x"; const b: `x${Open}` = "y"; const c: 1 = "x" as `x${Open}`; const d: 1 = "x" as `x${Name}`; const e: 1 = "x" as `x${Size}`; const f: 1 = `x${open}` as const;
type T = Uppercase<Name>; const a: 1 = "x" as T; const b: 1 = "X" as Capitalize<Open>; const c: Uppercase<Open> = "x"; const d: Uppercase<Open> = "X";
const a: 1 = undefined! as keyof Open; const b: 1 = undefined! as Name[]; const c: 1 = undefined! as Name["size"]; const d: 1 = undefined! as Open["size"];
const a: 1 = name.size; const b: 1 = open.size(); const c: 1 = open.nothing; const d: 1 = name.nothing; const e: 1 = size.nothing; open.size = 1; const f: 1 = [...name];
type Is<T> = T extends string ? 1 : 2; const a: 3 = undefined! as Is<Name>; type Of<T> = T extends Open ? [T] : 2; const b: 3 = undefined! as Of<string>; const c: 3 = undefined! as Of<Name | number>;
type Of<T> = T extends `${infer A}x` ? A : 2; const b: 3 = undefined! as Of<Open>; type In<T> = T extends (infer U) & {} ? U : 0; const c: 3 = undefined! as In<Open>; const d: 3 = undefined! as In<Name>;
type A = Exclude<Name, "a">; type B = Extract<Name, string>; type C = NonNullable<Name | undefined>; const a: 1 = undefined! as A; const b: 1 = undefined! as B; const c: 1 = undefined! as C; const d: 1 = undefined! as NonNullable<Open>;
const a: 1 = undefined! as Open & "a"; const b: 1 = undefined! as Name & string; const c: 1 = undefined! as Open & string; const d: 1 = undefined! as Open & {}; const e: 1 = undefined! as Open & Brand; const f: 1 = undefined! as Open & number;
const a: 1 = undefined! as string & {} & {}; const b: 1 = undefined! as ({}) & string; const c: 1 = undefined! as string & Hollow; const d: 1 = undefined! as (string & {}) & {}; const e: 1 = undefined! as "a" & {}; const f: 1 = undefined! as boolean & {};
const a: 1 = undefined! as symbol & {}; const b: 1 = undefined! as `a${string}` & {}; const c: 1 = undefined! as {} & `a${string}`; const d: 1 = undefined! as Uppercase<string> & {}; const e: 1 = undefined! as (string | number) & {}; const f: 1 = undefined! as ("a" | undefined) & {};
type Both<T> = T & {}; const a: 1 = undefined! as Both<string>; const b: 1 = undefined! as Both<Open>; const c: 1 = undefined! as Both<Name>; type Put<T> = "a" | (T & {}); const d: 1 = undefined! as Put<string>;
const a: 1 = undefined! as string | Open; const b: 1 = undefined! as Name | string; const c: 1 = undefined! as Open | "b" | undefined; const d: 1 = undefined! as ("ab" | "ac" | (`a${string}` & {})); const e: 1 = undefined! as (`a${string}` & {}) | `a${string}`;
declare function f<T extends Name>(t: T): T; const a: 1 = f("b"); const b: 1 = f(name); const c: 1 = f(open); const d: 1 = f(text); f(1);
declare function f<T extends Open>(t: T): T[]; const a: 1 = f("b"); let b = f("b"); const c: 1 = b; const d: 1 = f(open); f(1);
declare function f<T>(t: T): { t: T }; const a: 1 = f(open); const b: 1 = f(name); let c = f(name); const d: 1 = c; declare function g<T>(a: T, b: T): T; const e: 1 = g(open, "a"); const h: 1 = g(text, open); const i: 1 = g(size, "a"); 
declare function f<K extends Name>(k: K, v: Record<K, number>): K; f("a", {}); f("b", { b: 1 }); f(name, { a: 1 }); f(name, {}); const a: 1 = f(open, {});
function f(n: Name): Open { if (n === "a") return n; return n; } function g(n: Name): "a" { return n; } function h<T extends Name>(t: T): 1 { return t; } function i<T extends Open>(t: T) { if (t === "a") { const x: 1 = t; } return t.nothing; }
const f = (n: Name) => n; const a: 1 = f; const b = () => name; const c: 1 = b; const d = () => (num ? name : "c"); const e: 1 = d; const g = () => (num ? open : text); const h: 1 = g; const i = () => (num ? open : "z"); const j: 1 = i;
const a: 1 = num ? open : text; const b: 1 = num ? name : 1; const c: 1 = [open, text]; const d: 1 = [open, "a"]; const e: 1 = [name, "b"]; const g: 1 = [open, open]; const h: 1 = name || open; const i: 1 = open || 1; const j: 1 = open && 1; const k: 1 = open ?? 1; // wording: a union in a union written before a literal, and the name narrowing loses
interface Props { name?: Name; open: Open } declare const props: Props; const a: 1 = props; const b: 1 = props.name; const { name: n = "z", open: o } = props; const c: 1 = n; const d: 1 = o; const e: Required<Props> = props; const f: Props = {}; const g: Props = { open: 1 }; // wording: a union that loses `undefined` or a member loses its name
const a = name as "a"; const b = open as "b"; const c = open as number; const d = name as 1; const e = "a" as Open; const f = 1 as Open; const g = name as string; const h: 1 = name satisfies string; const i: 1 = "b" satisfies Name;
class A { name: Name = "b"; open: Open = 1; static x: Name; f(n: Name) { return this.name === "a" ? 1 : n; } } const a: 1 = new A().f("b"); const b: 1 = new A().open; class B extends A { name: "a" = "a"; open: string = "a"; } class C extends A { name: 1 = 1; } // wording: a union in a union, written before a literal
enum E { A = "a", B = "b" } const a: Name = E.A; const b: Open = E.B; const c: E = open; const d: E = name; if (name === E.A) { const x: 1 = name; } const e: 1 = undefined! as Open & E; enum N { A, B } const f: Size = N.A; const g: N = size; const h: N = size as number & {}; // wording: the member of the enum
for (const c of name) { const x: 1 = c; } for (const i of $range(1, size)) { const x: 1 = i; } for (const c of open) { const x: 1 = c; } const [a] = open; const b: 1 = a;
const list: Name[] = ["a", "q", 1]; const a: 1 = list.map((n) => n); const b: 1 = list[0]; list.push(1); list.includes(1); const set = new Set<Name>(["a", 1]); set.add(1); const map = new Map([[open, size]]); const c: 1 = map; map.set(1, 1);
const o = { [open]: 1, a: 2 }; const a: 1 = o; const p = { [name]: 1 }; const b: 1 = p; const q = { [size]: 1 }; const c: 1 = q; const l = { a: 1, b: 2 }; l[open]; l[name]; const t = [1, 2] as [number, number]; t[size]; t[num]; const d: 1 = [1][size]; // wording: the keys as they are written
type P = Pick<{ a: 1; b: 2 }, Name>; type Q = Partial<Record<Name, 1>>; const a: 1 = undefined! as Q; const b: Q = { a: 2, c: 3 }; type O = Omit<{ a: 1; b: 2 }, Name>; const c: 1 = undefined! as O; const d: 1 = undefined! as Record<Open, 1>; const e: 1 = undefined! as keyof Record<Name, 1>; const f: 1 = undefined! as keyof Record<Open, 1>;
function f(n: Name | undefined, s?: Open) { const a: 1 = n; const b: 1 = s; if (n === undefined) return; const c: 1 = n; const d: 1 = s!; const e: Open = s; } f(1); f("b", 1); f(undefined, undefined); // wording: a union that narrowing gives back loses its name
function isA(n: string): n is "a" { return n === "a"; } if (isA(name)) { const x: 1 = name; } else { const x: 1 = name; } if (isA(open)) { const x: 1 = open; } else { const x: 1 = open; } function isOpen(n: unknown): n is Open { return true; } if (isOpen(text)) { const x: 1 = text; } if (isOpen(name)) { const x: 1 = name; } else { const x: 1 = name; } if (isOpen(undefined! as string | number)) {} // wording: a union that narrowing gives back loses its name
declare const u: { kind: "a"; a: 1 } | { kind: Open; b: 2 }; if (u.kind === "a") { const x: 1 = u; } else { const x: 1 = u; } switch (u.kind) { case "b": { const x: 1 = u; } }
type D = "a" | (string & {}) | undefined; const a: 1 = undefined! as D; const b: 1 = undefined! as { d?: D }; const c: 1 = undefined! as D[]; const d: 1 = undefined! as [D, Open]; const e: 1 = undefined! as (d: D) => Open; const f: 1 = undefined! as "b" | Name; const g: 1 = undefined! as Exclude<D, undefined>;
declare const a: (string & {}) | (number & {}); const b: 1 = a; const c: 1 = a + 1; const d: 1 = `${a}`; const e: string | number = a; const f: typeof a = text; const g: typeof a = true; if (typeIs(a, "string")) { const x: 1 = a; } else { const x: 1 = a; }
declare const b: bigint & {};
print(name as Open as "z"); const n: never = open; const m: never = name; const o: unknown = open; const p: {} = name; const q: object = name; const r: defined = open; const s: Hollow = open; const t: { size(): number } = open; const v: { size: 1 } = open; const w: { x?: 1 } = open;
declare function over(n: "a"): 1; declare function over(n: Open): 2; const a: 3 = over("a"); const b: 3 = over("b"); const c: 3 = over(name); const d: 3 = over(open); const e: 3 = over(text); over(1);
declare function f(s: string): 1; declare const g: (s: Open) => 1; const a: typeof f = g; const b: typeof g = f; declare const h: (s: Name) => 1; const c: typeof f = h; const d: (s: "a") => 1 = h; const e: 5 = h;
let x: string = open; const a: 1 = x; let y: string | number = open; const b: 1 = y; let z: Name | undefined = open; const c: 1 = z; z = "a"; const d: 1 = z; z = "b"; const e: 1 = z; z = text; const f: 1 = z; let w: Open | "a" = "a"; const g: 1 = w; // wording: a union that narrowing gives back loses its name
