// A loop of Luau sends a generator nothing, and the result before as a second value: `yield` gives the first alone.
function rest(first?: unknown, second?: unknown) { return second === undefined; }
class Box {
	readonly alone: boolean;
	constructor(first?: unknown, second?: unknown) { this.alone = second === undefined; }
}
function* numbers(): Generator<number, void, undefined> {
	yield 0;
	print("call", rest(yield 1));
	print("after another", ((a: string, b?: unknown, c?: unknown) => c === undefined)("first", yield 2));
	print("new", new Box(yield 3).alone);
	print("brackets", rest((yield 4)));
	print("as", rest((yield 5) as unknown));
	const list: unknown[] = [yield 6];
	print("list", list[1] === undefined);
	const said = yield 7;
	print("a variable", rest(said));
	print("bare", rest(yield 8, yield 9));
	print("tagged", ((text: TemplateStringsArray, first?: unknown, second?: unknown) => second === undefined)`a ${yield 10} b`);
	print("in a string", `a ${rest(yield 11)}`);
}
for (const n of numbers()) print(n);

const kept: defined[] = [];
function* asks(): Generator<number, void, string> {
	kept.push(yield 1);
	kept.push([yield 2, yield 3]);
}
const answers = asks();
answers.next("");
for (const word of ["One", "Two", "Three"]) answers.next(word);
print(kept[0], (kept[1] as string[]).join(", "));
