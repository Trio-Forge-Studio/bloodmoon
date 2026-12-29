// A conditional alias given arrays of the type being declared, and keys known by what they extend.

type ActionOf<T extends string, P> = P extends void ? { type: T } : { type: T; payload: P };
type Action = ActionOf<"add", number> | ActionOf<"clear", void> | ActionOf<"batch", Action[]>;

function total(actions: Action[], from: number): number {
	let sum = from;
	for (const action of actions) {
		if (action.type === "add") sum += action.payload;
		else if (action.type === "clear") sum = 0;
		else sum = total(action.payload, sum);
	}
	return sum;
}

type Held<T> = [T] extends [undefined] ? "nothing" : { held: T };
type Nested = Held<Nested[]> | string;

function depth(nested: Nested): number {
	if (typeIs(nested, "string")) return 0;
	let most = 0;
	for (const inner of nested.held) most = math.max(most, depth(inner));
	return most + 1;
}

type Tree<T> = T extends undefined ? never : { inside: T };
type ByName = Tree<Map<string, ByName>> | Tree<number>;

function count(tree: ByName): number {
	if (typeIs(tree.inside, "number")) return tree.inside;
	let sum = 0;
	tree.inside.forEach((inner) => (sum += count(inner)));
	return sum;
}

// `string` is no key of `S`, whatever `S` says of its own keys.
function styled<S extends { [K in keyof S]: string }>(styles: S, arg: keyof S | { [K in keyof S]?: boolean }): string {
	if (typeIs(arg, "string")) return styles[arg];
	return "none";
}

interface Settings {
	musicVolume: number;
	soundVolume: number;
	musicName: string;
}

type Starting<Start extends string, Keys extends keyof Settings = keyof Settings> = Keys extends infer Key extends keyof Settings
	? Key extends `${Start}${string}`
		? Settings[Key]
		: never
	: never;

const both = <Name extends string, Key extends keyof Settings>(settings: Settings, keys: [Name & Key]): Settings[Key] => {
	const known: [keyof Settings] = keys;
	return settings[known[0]] as Settings[Key];
};

export function run() {
	print(total([{ type: "add", payload: 5 }, { type: "clear" }, { type: "batch", payload: [{ type: "add", payload: 2 }, { type: "add", payload: 3 }] }], 1));
	print(depth({ held: ["a", { held: [{ held: [] }] }] }));
	print(count({ inside: new Map<string, ByName>([["a", { inside: 2 }], ["b", { inside: new Map<string, ByName>([["c", { inside: 3 }]]) }]]) }));
	print(styled({ title: "big", body: "small" }, "body"), styled({ title: "big" }, { title: true }));
	const music: Starting<"music"> = "calm";
	print(music, both({ musicVolume: 1, soundVolume: 2, musicName: "calm" }, ["soundVolume"]));
}
