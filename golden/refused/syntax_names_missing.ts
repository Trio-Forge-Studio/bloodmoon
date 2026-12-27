// Reserved words where a name is declared: what has no name then clashes with what else has none, in
// TypeScript's words for each two of them.
export {};
// ---
function throw() {} enum void {}
function f1(enum) {}⏎function f2(class) {}⏎function f3(function) {}⏎function f4(while) {}⏎function f5(for) {}
import * as  while from "foo"⏎let typeof = 10;⏎function throw() {}⏎namespace void {}⏎let {while, return} = { while: 1, return: 2 };⏎let {this, switch: { continue} } = { this: 1, switch: { continue: 2 }};⏎let [debugger, if] = [1, 2];⏎enum void {}⏎function f(default: number) {}⏎class C { m(null: string) {} }
import * as while from "foo"; import * as if from "foo";
import a, * as if from "./other"; import b, * as while from "./other";
import * as if from "./other"; enum while {}
import * as if from "./other"; function while() {}
enum void {} namespace void {}
export function if() {} export enum while {}
function f() { function if() {} enum while {} }
export default function while() {} enum if {}
let a = function if() {}; let b = class while {};
class C { if x; } class D<in> {} function g<while, if>() {}
interface if {} class while {} function if() {}
export default function ();
export default function (); let x = ;
export default function (a) let y = 1;
export default function (a: number): void; function g() {}
export default function* ();
let b = { foo(), foo() {} }; // differs: as TypeScript 7.1 judges it
let b = { foo() {}, foo() {} }; // differs: as TypeScript 7.1 judges it
let b = { foo() {}, foo() {} }; let c = ; // differs: as TypeScript 7.1 judges it
function f(x: number)=>2*x; f(undefined!); let w; w = f(1); f(w);
declare function f(x: number)=>2*x; let v: string = f(1);
type T1<in in> = T1;⏎type T2<out out> = T2;
type T1<Q> = T1; type T2 = T2; type T3<Q> = T3<Q>; type T4<Q> = { q: T4 }; type T5<Q> = T5 | 1; type T6<Q> = T6[];
type T1<Q> = T8; type T8 = T1; type T9<Q> = T9<Q, Q>;
function identity<T>(arg: T: T {⏎    return arg;⏎} // differs: as TypeScript 7.1 judges it
function f(q: { b: number }: string) { return b; } type F = (arg: T: T { return arg; }) => void; // differs: as TypeScript 7.1 judges it
declare function f(q: number, { b: q }): void; declare function g({ x: r, y: r }): void; // differs: as TypeScript 7.1 judges it
declare function f({ x: q }, { b: q }): typeof q; // differs: as TypeScript 7.1 judges it
let q = 1; let q = 2; enum q {} function r() {} let r = 1; enum r {} var s = 1; var s = 2; enum s {}
