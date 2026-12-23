// Names in quotes keep their spelling, except for the escapes that Luau writes differently.
const slash = 1;
let changes = 2;
function twice(n: number) {
	return n * 2;
}
class Shape {}

export { slash as "back\\slash", slash as 'single\'s "double"', slash as "a\u{62}c", slash as "tab\there" };
export { changes as "chan\\ges", twice as "tw\qice", Shape as "plain", Shape as 'end' };

export function change() {
	changes += 1;
	return changes;
}
