// A loop sends a generator nothing, and then the result before: `yield` gives the first alone.
function count(...all: unknown[]) { return all.size(); }
class Box {
	readonly held: number;
	constructor(...all: unknown[]) { this.held = all.size(); }
}
const kept: defined[] = [];
function* numbers(): Generator<number, void, undefined> {
	print("call", count(yield 1));
	print("after another", count("first", yield 2));
	print("first of two", count(yield 3, "last"));
	print("new", new Box(yield 4).held);
	print("brackets", count((yield 5)));
	print("as", count((yield 6) as unknown));
	print("none", count(yield* others()));
	const list = [yield 7];
	print("list", list.size());
	const said = yield 8;
	print("alone", count(said));
}
function* others(): Generator<number, void, undefined> { yield 10; }
for (const n of numbers()) print(n);

function* asks(): Generator<number, void, string> {
	kept.push(yield 1);
	kept.push([yield 2, yield 3]);
	kept.push(string.lower(yield 4));
}
const answers = asks();
answers.next();
for (const word of ["One", "Two", "Three", "Four"]) answers.next(word);
print(kept[0], (kept[1] as string[]).join(), kept[2]);
