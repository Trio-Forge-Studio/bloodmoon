// Elements of `bloodmoon/ui`: each becomes the lines that make the instance. `fire` is of the Roblox that `run.mjs` runs this in.
declare function fire(object: Instance, event: string, ...given: unknown[]): void;
type Made = ReturnType<typeof one>;
function one() {
	return <frame />;
}
const as = <T extends Instance>(made: Made) => made as unknown as T;

// What Studio gives a new one, not what `Instance.new` does.
const plain = as<TextLabel>(<textlabel />);
assert(plain.ClassName === "TextLabel" && plain.Parent === undefined);
assert(plain.Text === "" && plain.Font === Enum.Font.SourceSans && plain.BorderSizePixel === 0);
assert(plain.TextColor3 === new Color3(0, 0, 0) && plain.BackgroundColor3 === new Color3(1, 1, 1));
const screen = as<ScreenGui>(<screengui DisplayOrder={3} ResetOnSpawn />);
assert(screen.ZIndexBehavior === Enum.ZIndexBehavior.Sibling && screen.ResetOnSpawn && screen.DisplayOrder === 3);
const list = as<UIListLayout>(<uilistlayout Padding={new UDim(0, 4)} />);
assert(list.SortOrder === Enum.SortOrder.LayoutOrder && list.Padding.Offset === 4);

// What the element says itself is written once.
const title = as<TextLabel>(<textlabel Text="Swords &amp; bows" BorderSizePixel={2} FontFace={Font.fromEnum(Enum.Font.Gotham)} />);
assert(title.Text === "Swords & bows" && title.BorderSizePixel === 2);

// Children, in braces and in fragments too.
const card = as<Frame>(
	<frame Name="card" Size={UDim2.fromOffset(200, 80)}>
		<uicorner CornerRadius={new UDim(0, 8)} />
		{/* Nothing comes of this. */}
		{<textlabel Name="name" Text="Cat" />}
		<>
			<textlabel Name="price" Text="40">
				<uipadding PaddingLeft={new UDim(0, 2)} />
			</textlabel>
			<textbutton Name="buy" />
		</>
	</frame>,
);
assert(card.Parent === undefined);
assert(
	card
		.GetChildren()
		.map(c => c.Name)
		.join(" ") === "UICorner name price buy",
);
assert(card.FindFirstChild("price")!.FindFirstChildOfClass("UIPadding")!.PaddingLeft.Offset === 2);

// Everything runs in the order it is written.
const seen: string[] = [];
function say<T>(name: string, value: T) {
	seen.push(name);
	return value;
}
const pair = [
	say("before", 1),
	<frame Name={say("name", "a")} Visible={say("visible", false)}>
		<textlabel Text={say("first", "b")} />
		<textlabel Text={say("second", "c")} />
	</frame>,
	say("after", 2),
] as const;
assert(seen.join(" ") === "before name visible first second after" && pair[0] === 1 && pair[2] === 2);
assert(as<Frame>(pair[1]).Name === "a" && !as<Frame>(pair[1]).Visible);

// `undefined` counts as not given.
function label(text?: string, order?: number, touched?: () => void) {
	return as<TextButton>(<textbutton Text={text} LayoutOrder={order} Activated={touched} />);
}
assert(label().Text === "" && label().LayoutOrder === 0);
assert(label("x", 5).Text === "x" && label("x", 5).LayoutOrder === 5);

// Events, with what listened when the element was made.
let count = 0;
let step = () => {
	count += 1;
};
const button = as<TextButton>(<textbutton Activated={step} MouseEnter={(x, y) => (count += x * y)} Text={say("text", "Buy")} />);
step = () => {
	count = -100;
};
fire(button, "Activated");
fire(button, "MouseEnter", 2, 5);
assert(count === 11);
let touched = 0;
const other = label("y", undefined, () => touched++);
fire(other, "Activated");
fire(label("z"), "Activated");
assert(touched === 1);

// Nobody hears of how the element itself was made.
const heard: Instance[] = [];
const box = as<Frame>(
	<frame ChildAdded={child => heard.push(child)}>
		<frame />
	</frame>,
);
assert(heard.size() === 0);
as<Frame>(one()).Parent = box;
assert(heard.size() === 1);

// Any class that a script can make.
const model = as<Folder>(
	<folder Name="things">
		<numbervalue Name="coins" Value={12} />
	</folder>,
);
assert((model.FindFirstChild("coins") as NumberValue).Value === 12);
