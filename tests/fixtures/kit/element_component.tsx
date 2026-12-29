// A component is a function that is called where its element stands. It gets a table: what surely stays as it is lies in that, and the rest is asked
// for each time the component reads it. `packages/library/run.mjs` gives these: a state object, a piece of a screen, and `fire`.
declare function living<T extends object>(value: T): T;
declare function piece(make: () => void): () => void;
declare function fire(object: Instance, event: string, ...args: unknown[]): void;
type Made = ReturnType<typeof one>;
function one() {
	return <frame />;
}
const as = <T extends Instance>(made: Made) => made as unknown as T;
function same<T>(is: T, wanted: T) {
	if (is !== wanted) error(`${is} is not ${wanted}`, 2);
}
const save = living<{ coins: number; name?: string }>({ coins: 5 });
let said = "";
const say = (word: string) => (said += word);

interface CardProps {
	name: string | undefined;
	coins?: number;
	wide?: boolean;
	onBuy?: (coins: number) => void;
}
let cards = 0;
function Card(props: CardProps) {
	cards++;
	return (
		<frame Name="Card" Visible={props.wide}>
			<textlabel Text={`${props.name ?? "nobody"}: ${props.coins ?? 0}`} />
			<textbutton Activated={() => props.onBuy?.(props.coins ?? 0)} />
		</frame>
	);
}
const text = (card: Frame) => card.FindFirstChildOfClass("TextLabel")!.Text;

// What a component reads is followed, although it does not know that it can change. It runs once.
let card = undefined! as Frame;
let bought = 0;
const stop = piece(() => {
	card = as<Frame>(<Card name={save.name} coins={save.coins + 1} wide onBuy={coins => (bought = coins)} />);
});
same(text(card), "nobody: 6");
same(card.Visible, true);
save.coins = 10;
save.name = "cat";
same(text(card), "cat: 11");
fire(card.FindFirstChildOfClass("TextButton")!, "Activated");
same(bought, 11);
save.name = undefined;
same(text(card), "nobody: 11");
same(cards, 1);
stop();
save.coins = 20;
same(text(card), "nobody: 11");

// Without anything that can change it stands anywhere, and gets a plain table.
same(text(as<Frame>(<Card name="dog" />)), "dog: 0");
const Empty = () => <frame Name="Empty" />;
same(as<Frame>(<Empty />).Name, "Empty");

// In an element, in a component, in the order in which they are written, and from an object.
const parts = {
	Row: (props: { n: number }) => {
		say(`row ${props.n} `);
		return <textlabel LayoutOrder={props.n} />;
	},
};
function List(props: { from: number }) {
	say("list ");
	return (
		<frame>
			<parts.Row n={props.from} />
			<Empty />
			<parts.Row n={props.from + 1} />
		</frame>
	);
}
piece(() => {
	const list = as<Frame>(<List from={save.coins} />);
	same(said, "list row 20 row 21 ");
	same(
		list
			.GetChildren()
			.map(c => (c.IsA("TextLabel") ? c.LayoutOrder : c.Name))
			.join(),
		"20, Empty, 21",
	);
	save.coins = 30;
	same((list.GetChildren()[2] as TextLabel).LayoutOrder, 31);
});

// The attributes run in their order, also when one needs a line of its own. What may have read something alive runs when it is read.
said = "";
function word(w: string) {
	say(w);
	return w;
}
const Words = (props: { a: string; b: number; c: string; d?: string }) => {
	say("|");
	return <textlabel Text={props.a + props.b + props.c} />;
};
let n = 1;
piece(() => {
	same(as<TextLabel>(<Words a={word("a")} b={n++} c={word("c")} d={word("d")} />).Text, "a1c");
	same(said, "|ac");
	same(n, 2);
});

// One of two components, a component with a type parameter, and one that is made in a loop.
const Other = (props: { name: string | undefined }) => <frame Name={props.name} />;
const Which = n > 1 ? Other : Card;
same(as<Frame>(<Which name="which" />).Name, "which");
function Pick<T extends defined>(props: { of: T[]; show: (item: T) => string }) {
	return <textlabel Text={props.of.map(item => props.show(item)).join()} />;
}
same(as<TextLabel>(<Pick<number> of={[1, 2]} show={item => `${item * 2}`} />).Text, "2, 4");
const made: TextLabel[] = [];
piece(() => {
	for (let i = 0; i < 3; i++) made.push(as<TextLabel>(<Words a="" b={i + save.coins} c="" />));
});
save.coins = 40;
same(made.map(m => m.Text).join(), "40, 41, 42");

// What takes props apart, copies them or goes over them finds those that can change too, and has what they are at that moment.
interface Some {
	coins?: number;
	name?: string;
	wide?: boolean;
}
function Whole(props: Some) {
	const all = { coins: 0, name: "?", ...props };
	const copy = { ...props };
	const { wide, ...others } = props;
	let sum = 0;
	for (const [key, value] of pairs(props)) sum += key.size() + (typeIs(value, "number") ? value : 0);
	said = `${all.coins} ${all.name} ${copy.coins} ${copy.name} ${wide} ${others.coins} ${others.name} ${sum}`;
	return <frame />;
}
piece(() => {
	<Whole coins={save.coins} wide />;
	same(said, "40 ? 40 nil true 40 nil 49");
	<Whole name="x" />;
	same(said, "0 x nil x nil nil x 4");
});

// What does not come out as a loop fails, so nothing is lost without a word. Nor can a component set a prop.
const spread = (some: Some) => ({ ...some });
function Fails(props: Some) {
	const other = props;
	const runs: Array<() => void> = [
		() => {
			spread(props);
		},
		() => {
			for (const [key] of pairs(other)) say(key);
		},
		() => {
			next(other);
		},
		() => {
			props.coins = 1;
		},
	];
	for (const run of runs) say(pcall(run)[0] ? "ok " : "error ");
	return <frame />;
}
said = "";
piece(() => {
	<Fails coins={save.coins} wide />;
});
same(said, "error error error error ");

// A function that gives an element and is no component goes over what it is given as ever.
function rows(prices: Record<string, number>, names: string[]) {
	let sum = 0;
	for (const [, price] of pairs(prices)) sum += price;
	const [first] = next(names);
	return <textlabel LayoutOrder={sum} Text={`${first}`} />;
}
same(as<TextLabel>(rows({ a: 1, b: 2 }, ["x"])).LayoutOrder, 3);

// An attribute that changes a variable does so once, whether or not the component reads it.
let order = 0;
let last = "";
const Twice = (props: { at: number; also?: number }) => <textlabel LayoutOrder={props.at + props.at} />;
same(as<TextLabel>(<Twice at={order++} />).LayoutOrder, 0);
same(as<TextLabel>(<Twice at={(order += 2)} also={((last = "set"), 1)} />).LayoutOrder, 6);
same(as<TextLabel>(<textlabel LayoutOrder={++order} />).LayoutOrder, 4);
same(order, 4);
same(last, "set");
