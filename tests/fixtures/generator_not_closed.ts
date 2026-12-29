// JavaScript closes a generator that a loop leaves early: what its `finally` holds runs then. In Luau it stays where it was.
const said = new Array<string>();
function* numbers(name: string) {
	try {
		yield 1;
		yield 2;
	} finally {
		said.push(`${name} closed`);
	}
}
/** Prints what was said since the last time. */
function told(what: string) {
	print(what, said.size() === 0 ? "nothing" : said.join(", "));
	said.clear();
}

for (const n of numbers("whole")) said.push(`${n}`);
told("to its end:");

for (const n of numbers("break")) {
	said.push(`${n}`);
	break;
}
told("break:");

function first() {
	for (const n of numbers("return")) return n;
	return 0;
}
said.push(`${first()}`);
told("return:");

for (const a of [1, 2]) {
	for (const n of numbers("continue")) {
		if (n === 1) continue;
		said.push(`${a}${n}`);
	}
}
told("continue:");

const [ok] = pcall(() => {
	for (const n of numbers("error")) throw `${n}`;
});
said.push(`${ok}`);
told("an error in the loop:");

const [one] = numbers("pattern");
said.push(`${one}`);
told("a pattern:");
export {};
