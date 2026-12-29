// What an element follows: a value that may have read something alive is worked out again when that has changed.
// `packages/library/run.mjs` gives these: a state object, a piece of a screen with a function that ends it, and the errors that were reported.
declare function living<T extends object>(value: T): T;
declare function piece(make: () => void): () => void;
declare function reported(): number;
type Made = ReturnType<typeof one>;
function one() {
	return <frame />;
}
const as = <T extends Instance>(made: Made) => made as unknown as T;

const save = living<{ coins: number; name?: string; wide: boolean; color?: Color3; corner?: UDim }>({ coins: 5, wide: false });
/** Without what TypeScript would know afterwards: it does not see that a change of `save` changes the screen. */
function same<T>(is: T, wanted: T) {
	if (is !== wanted) error(`${is} is not ${wanted}`, 2);
}
let runs = 0;
function count(n: number) {
	runs++;
	return n;
}

let label = undefined! as TextLabel;
let box = undefined! as Frame;
const stop = piece(() => {
	label = as<TextLabel>(<textlabel Name={save.name} Text={`${save.coins} coins`} TextSize={count(12)} LayoutOrder={count(save.coins)} Visible={!save.wide} />);
	box = as<Frame>(
		<frame Size={save.wide ? "100% 40" : "50% 40"} Position={`0 ${save.coins}`} BackgroundColor3={save.color} corner={save.corner} padding={`${save.coins} 2`}>
			<uiscale Scale={save.coins / 5} />
		</frame>,
	);
});
const scale = box.FindFirstChildOfClass("UIScale")!;
same(label.Text, "5 coins");
same(label.Name, "TextLabel");
same(label.LayoutOrder, 5);
same(label.Visible, true);
same(runs, 2);
same(box.Size, UDim2.fromScale(0.5, 0).add(UDim2.fromOffset(0, 40)));
same(box.Position, UDim2.fromOffset(0, 5));
same(scale.Scale, 1);
same(box.BackgroundColor3, new Color3(1, 1, 1));
same(box.FindFirstChildOfClass("UICorner"), undefined);

save.coins = 10;
same(label.Text, "10 coins");
same(label.LayoutOrder, 10);
same(box.Position, UDim2.fromOffset(0, 10));
same(scale.Scale, 2);
// What read nothing alive ran once.
same(runs, 3);
const paddings = box.GetChildren().filter(c => c.IsA("UIPadding"));
same(paddings.size(), 1);
same((paddings[0] as UIPadding).PaddingTop, new UDim(0, 10));
same((paddings[0] as UIPadding).PaddingLeft, new UDim(0, 2));

// What becomes `undefined` is as it was before.
save.name = "coins";
save.color = new Color3();
save.corner = new UDim(0, 4);
save.wide = true;
same(label.Name, "coins");
same(box.BackgroundColor3, new Color3());
same(box.FindFirstChildOfClass("UICorner")!.CornerRadius, new UDim(0, 4));
same(label.Visible, false);
same(box.Size, new UDim2(1, 0, 0, 40));
save.name = undefined;
save.color = undefined;
save.corner = undefined;
same(label.Name, "TextLabel");
same(box.BackgroundColor3, new Color3(1, 1, 1));
same(box.FindFirstChildOfClass("UICorner"), undefined);

// A property that was given its value already is not written again.
label.Text = "by hand";
save.coins = 10;
same(label.Text, "by hand");

// One that fails keeps its last value, and hurts nobody else.
const pet = living({ name: "cat", level: 1 });
let card = undefined! as TextLabel;
piece(() => {
	card = as<TextLabel>(<textlabel Text={pet.level > 1 ? error("no such level") : pet.name} LayoutOrder={pet.level} />);
});
same(reported(), 0);
pet.level = 2;
same(reported(), 1);
same(card.Text, "cat");
same(card.LayoutOrder, 2);
pet.level = 1;
pet.name = "dog";
same(reported(), 1);
same(card.Text, "dog");

// Each turn of a loop has its own variables, also for what runs again later.
const turns: TextLabel[] = [];
const words = ["x", "y", "z"];
piece(() => {
	for (let i = 0; i < words.size(); i++) turns.push(as<TextLabel>(<textlabel Text={`${i}:${words[i]} ${pet.level}`} />));
	for (let i = 0, j = 5; i < 2; i++, j--) turns.push(as<TextLabel>(<textlabel Text={`${i}${j} ${pet.level}`} />));
});
pet.level = 3;
same(turns.map(t => t.Text).join(", "), "0:x 3, 1:y 3, 2:z 3, 05 3, 14 3");

// A change writes what an attribute writes, before the next value is read.
piece(() => {
	let n = 0;
	const seen = <textlabel LayoutOrder={pet.level + n++} />;
	const list = [n, ((pet.level = 4), n)];
	same(list.join(", "), "1, 2");
	same(seen !== undefined, true);
});

// An element in what a word is given.
let outer = undefined! as Frame;
const px = (made: Made, n: number) => new UDim(as<Frame>(made).GetChildren().size(), n);
piece(() => {
	outer = as<Frame>(<frame corner={px(<frame corner="1" />, pet.level)} />);
});
pet.level = 6;
same(outer.FindFirstChildOfClass("UICorner")!.CornerRadius, new UDim(1, 6));
same(outer.GetChildren().size(), 1);

// Nothing runs once the piece has ended.
stop();
save.coins = 20;
same(runs, 3);
same(label.LayoutOrder, 10);

// Where nothing would end it, an element may not follow. One that only might have is made.
assert(as<TextLabel>(<textlabel TextSize={count(8)} />).TextSize === 8);
const [ok, why] = pcall(() => <textlabel Text={pet.name} />);
assert(!ok && tostring(why).find("nothing here would ever end that")[0] !== undefined);
