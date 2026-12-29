// A component that takes its props apart: the names stay alive. What an element shows of one follows it, and a function keeps what it had when it
// began. `packages/library/run.mjs` gives these: a state object, a piece of a screen, `fire`, and the errors that were reported.
declare function living<T extends object>(value: T): T;
declare function piece(make: () => void): () => void;
declare function fire(object: Instance, event: string, ...args: unknown[]): void;
declare function reported(): number;
type Made = ReturnType<typeof one>;
function one() {
	return <frame />;
}
const as = <T extends Instance>(made: Made) => made as unknown as T;
function same<T>(is: T, wanted: T) {
	if (is !== wanted) error(`${is} is not ${wanted}`, 2);
}
interface Pet {
	name: string;
	level?: number;
}
const save = living<{ coins?: number; name: string; pet: Pet; wide: boolean; loud: boolean }>({ coins: 5, name: "cat", pet: { name: "Tom" }, wide: false, loud: false });
let said = "";
const say = (word: string) => {
	said += word;
};

interface CardProps {
	name: string;
	coins?: number;
	children?: undefined;
	onBuy?: (name: string, coins: number) => void;
}
let cards = 0;
function Card({ name, coins: price = 1, onBuy }: CardProps) {
	cards++;
	const long = () => `${name} for ${price}`;
	return (
		<frame Name={name}>
			<textlabel Text={price > 5 ? `${name}, ${price}` : name} LayoutOrder={price} />
			<textlabel Text={long()} />
			<textbutton Activated={() => onBuy?.(name, price)} />
		</frame>
	);
}
let card = undefined! as Frame;
const texts = () => {
	const all = new Array<string>();
	for (const c of card.GetChildren()) if (c.IsA("TextLabel")) all.push(c.Text);
	return all.join(" | ");
};
const button = (at: Instance) => at.FindFirstChildOfClass("TextButton")!;
piece(() => {
	card = as<Frame>(<Card name={save.name} coins={save.coins} onBuy={(name, coins) => say(`${name}${coins} `)} />);
});
same(texts(), "cat | cat for 5");
save.coins = 10;
same(texts(), "cat, 10 | cat for 10");
fire(button(card), "Activated");
save.name = "dog";
same(card.Name, "dog");
same(texts(), "dog, 10 | dog for 10");
fire(button(card), "Activated");
// The default counts whenever nothing is given.
save.coins = undefined;
same(texts(), "dog | dog for 1");
same((card.GetChildren()[0] as TextLabel).LayoutOrder, 1);
fire(button(card), "Activated");
same(said, "cat10 dog10 dog1 ");
same(cards, 1);

// One run of a function sees one value, also after a wait and in a function that it makes.
const waits: Array<() => void> = [];
function Slow({ name }: { name: string }) {
	const run = () => {
		const later = () => say(`${name} `);
		save.name = "bird";
		say(`${name} `);
		waits.push(later);
	};
	return <textbutton Activated={run} Text={name} />;
}
said = "";
piece(() => {
	const slow = as<TextButton>(<Slow name={save.name} />);
	fire(slow, "Activated");
	same(slow.Text, "bird");
	fire(slow, "Activated");
});
for (const w of waits) w();
same(said, "dog bird dog bird ");

// A default that has to be worked out is worked out once for all who ask, and again when what it read changes.
let made = 0;
const list = (...items: string[]) => {
	made++;
	return items;
};
function Names({ first, names = list(first, save.pet.name), label = names.join("+") }: { first: string; names?: string[]; label?: string }) {
	return (
		<frame Name={label}>
			<textlabel Text={names.join()} LayoutOrder={names.size()} />
		</frame>
	);
}
piece(() => {
	const names = as<Frame>(<Names first="a" />);
	const label = names.FindFirstChildOfClass("TextLabel")!;
	same(label.Text, "a, Tom");
	same(names.Name, "a+Tom");
	same(made, 1);
	save.pet = { name: "Tim" };
	same(label.Text, "a, Tim");
	same(names.Name, "a+Tim");
	same(made, 2);
	const given = as<Frame>(<Names first="a" names={["b", "c"]} label="mine" />);
	same(given.FindFirstChildOfClass("TextLabel")!.Text, "b, c");
	same(given.Name, "mine");
	same(made, 2);
});

// A pattern in the pattern, a name in quotes, and a parameter with a default of its own.
const Deep = ({ pet: { name, level = 3 }, "max-level": most = 9 }: { pet: Pet; "max-level"?: number }) => <textlabel Text={`${name} ${level}/${most}`} />;
piece(() => {
	const deep = as<TextLabel>(<Deep pet={save.pet} max-level={5} />);
	same(deep.Text, "Tim 3/5");
	save.pet = { name: "Rex", level: 4 };
	same(deep.Text, "Rex 4/5");
});
const Alone = ({ title = "none" }: { title?: string } = {}) => <textlabel Text={title} />;
same(as<TextLabel>(<Alone />).Text, "none");
same(as<TextLabel>(Alone()).Text, "none");
same(as<TextLabel>(Alone({ title: "x" })).Text, "x");

// A function of a component that gives elements too follows as the component does, and so does a component made in it.
function Rows({ name, coins = 0 }: { name: string; coins?: number }) {
	const row = (n: number) => <textlabel Text={`${n} ${name}`} />;
	const Inner = ({ n }: { n: number }) => <textlabel Text={`${name} ${n + coins}`} />;
	const [first, second] = [row(1), row(2)];
	said = `${typeIs(first, "Instance")}${second !== first}`;
	const rows = <frame />;
	as<Instance>(first).Parent = as<Instance>(rows);
	as<Instance>(second).Parent = as<Instance>(rows);
	as<Instance>(<Inner n={coins * 2} />).Parent = as<Instance>(rows);
	return rows;
}
piece(() => {
	save.name = "ant";
	save.coins = 1;
	card = as<Frame>(<Rows name={save.name} coins={save.coins} />);
	same(texts(), "1 ant | 2 ant | ant 3");
	save.name = "bee";
	save.coins = 2;
	same(texts(), "1 bee | 2 bee | bee 6");
	same(said, "truetrue");
});

// What a prop says of a word, and of an event: the function is asked for when the event comes.
function Look({ round, wide, loud, onPress }: { round?: UDim; wide: boolean; loud: boolean; onPress?: () => void }) {
	return <textbutton corner={round} padding={wide ? "8" : undefined} Activated={onPress} MouseEnter={loud ? () => say("LOUD ") : () => say("quiet ")} />;
}
piece(() => {
	said = "";
	const look = as<TextButton>(<Look round={save.wide ? new UDim(0, 4) : undefined} wide={save.wide} loud={save.loud} onPress={save.wide ? () => say("wide ") : undefined} />);
	fire(look, "Activated");
	fire(look, "MouseEnter");
	same(look.GetChildren().size(), 0);
	save.wide = true;
	save.loud = true;
	same(look.GetChildren().size(), 2);
	fire(look, "Activated");
	fire(look, "MouseEnter");
	same(said, "quiet wide LOUD ");
});

// The name of a prop can be that of something else further in.
function Shadow({ name, n = 2 }: { name: string; n?: number }) {
	const twice = (name: number) => name * n;
	const other = (text = name) => {
		const name = "inner";
		return `${text} ${name} ${twice(4)}`;
	};
	return <textlabel Text={other()} Name={{ name }.name} />;
}
piece(() => {
	const shadow = as<TextLabel>(<Shadow name={save.name} />);
	same(shadow.Text, "bee inner 8");
	same(shadow.Name, "bee");
	save.name = "fly";
	same(shadow.Text, "fly inner 8");
	same(shadow.Name, "fly");
});
same(reported(), 0);
