// What an item of a generic array takes.
declare const n: number; declare const s: string;
// ---
const f = <T extends string[]>(x: T): T[number] => 1;
const f = <T extends { [k: string]: string }>(x: T): T[string] => "a";
function f<T extends string[]>(x: T) { let y: T[number] = x[0]; y = "a"; y = 1; }
function f<T extends Record<string, string>>(x: T): T[keyof T] { return "a"; }
