// 3010, 3015: `yield*` hands on what is sent, and variables that need no copy.
function* inner(): Generator<number, number, number> {
	return (yield 1) + 1;
}
function* outer(): Generator<number, number, number> {
	return yield* inner();
}
print(outer().next());

const set = new Set<thread>();
set.add(coroutine.running());
const map = new Map<string, Instance>();
const world = game.GetService("Workspace");
map.set(`Name: ${world.Name}`, world.FindFirstChild("M")!);
const list = [`T`];
list.push(`U`);
export function push(to: Array<string>, s: string) {
	to.push(s);
	const t = s;
	to.push(t);
}
export function health(char: Model | undefined) {
	const h = char?.FindFirstChildOfClass("Humanoid")?.Health;
	print(h);
	return h;
}
const { a } = { a: 3 };
export function check(arg: unknown) {
	if (!typeIs(arg, "string")) error("no");
	return arg + a;
}
