export {};
// ---
declare const r: R<"a">; r.x; interface R<T extends "a" | "b"> { x: T; [r.x]: "b"; } declare const r2: R<"b">; const v: "b" = r2.a; const k: keyof R<"b"> = "a"; const o: R<"b"> = { x: "b", a: "b" };
declare const r: R<"a">; interface R<T extends "a" | "b"> { x: T; [r.x]: "b"; } const n: number = r.a; const m: number = r.x; // differs: roblox-ts reads the type before it knows this name
declare const r: R<"a">; declare class R<T extends "a" | "b"> { x: T; [r.x]: "b"; } declare const r2: R<"b">; const n: number = r2.a; // differs: as TypeScript 7.1 judges it
declare const r: { x: "a"; [r.x]: number }; const n: string = r.a; // differs: the name asks for the type around it
type R = { x: "a"; [r.x]: number }; declare const r: R; const n: string = r.a; const k: keyof R = 1; // differs: the name asks for the type around it
declare const r: R; interface R { x: "a"; [r.x]: number; [r.a]: string } const n: string = r.a;
declare const r: R; interface R { x: "a"; [r.y]: number; } const n: string = r.a;
declare const r: R; interface R extends S { [r.x]: number; } interface S { x: "a" } const n: string = r.a;
declare const r: R; interface R { m(): "a"; [r.m()]: number; }
declare const r: R; declare const s: S; interface R { x: "a"; [s.x]: number; } interface S { x: "b"; [r.x]: number } const n: string = r.b; const m: string = s.a;
declare const r: R; interface R { x: "a"; [r["x"]]: number; ["c"]: number; [r.c]: number } const n: string = r.a; const m: string = r.c;
declare const r: R; interface R { x: "a"; [key: string]: unknown; [r.x]: number; } const n: string = r.a;
const k: keyof P = 0; interface P { a?: string; [key: string]: P[keyof P]; }
interface P { a?: string; [key: string]: P[keyof P]; } const k: keyof P = 0; declare const p: P; const n: number = p.b; // differs: as TypeScript 7.1 judges it
interface A { a?: string } const k: keyof P = 0; interface P extends A { [key: string]: P[keyof P]; }
interface A { a?: string } interface P extends A { [key: string]: P[keyof P]; } const k: keyof P = 0; // missed: TypeScript 7.1 refuses it
interface P { a: string; [key: string]: P[keyof P]; } declare const p: P; const n: number = p.b;
interface P { a: string; [key: string]: P["a"]; } declare const p: P; const n: number = p.b;
interface P { a: string; [key: string]: P["b"]; } declare const p: P; const n: number = p.b;
interface P { a: string; [key: string]: P[string]; } declare const p: P; const n: number = p.b;
interface P { a: string; [key: keyof P]: string; } declare const p: P; const n: number = p.b;
type P = { a: string; [key: string]: P[keyof P] }; declare const p: P; const n: number = p.b; const k: keyof P = true; // differs: roblox-ts takes the index for never when it asks for itself
class C { c?: string } class P extends C { b?: number; [key: string]: P[keyof P]; } const k: keyof P = 0; declare const p: P; const n: boolean = p.z; // differs: roblox-ts loses the index when it asks for itself
interface P { a: string; [key: string]: { v: keyof P } | string; } declare const p: P; const n: number = p.b;
interface P { [key: number]: P[keyof P]; b: 1 } declare const p: P; const n: string = p[1];
class C { c?: string } interface P extends C { [key: string]: P[keyof P]; } const k: keyof P = 0; declare const q: P; const n: boolean = q.other; // differs: roblox-ts loses the index when it asks for itself
class C { c?: string } class P extends C { b?: number; [key: string]: P[keyof P]; } const p = new P(); const n: number = p.b;
class C { c = "" } class P extends C { b = 1; [key: string]: P[keyof P]; } const p = new P(); const s: string = p.c;
class C { c = "" } class P extends C { b = 1; [key: string]: P["c"]; } const p = new P(); // missed: roblox-ts loses the index when it asks for itself
class C { c = "" } class P extends C { [key: string]: P["c"]; } const p = new P(); const n: number = p.z; // differs: roblox-ts loses the index when it asks for itself
class C<T> { c!: T } class P extends C<string> { [key: string]: P[keyof P]; } const p = new P(); const n: number = p.c;
class C { c = "" } interface I { i: number } class P extends C { [key: string]: P[keyof P]; } interface P extends I { j: boolean } const p = new P(); const n: number = p.c;
