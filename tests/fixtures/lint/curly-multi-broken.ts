// rules: curly ["multi"]
// fixes differ: a type, an interface and an enum can only stand in a block, not alone behind a condition, and an `if` does not take an empty statement
declare const a: boolean;
declare function use(...args: Array<unknown>): number;

if (a) { type Local = number; }
if (a) {
	interface Shape { x: number }
}
if (a) use(1); else { type Local = string; }
while (a) { enum Kind { One } }
if (a) { use(2); }
if (a) { ; }
if (a) use(1); else { ; }
while (a) { ; }
export {};
