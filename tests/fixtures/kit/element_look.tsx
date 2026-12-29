import type { Color, Length } from "bloodmoon/ui/jsx-runtime";
// The strings that stand for values of Roblox in elements of `bloodmoon/ui`, and its six words for how something looks.
type Made = ReturnType<typeof one>;
function one() {
	return <frame />;
}
const as = <T extends Instance>(made: Made) => made as unknown as T;
const part = <T extends keyof Instances>(of: Instance, name: T) => of.FindFirstChildOfClass(name) as Instances[T];

const card = as<Frame>(<frame Size="100% 40" Position="100%-20 0" AnchorPoint="1 0.5" BackgroundColor3="#f2a900" AutomaticSize="Y" />);
assert(card.Size === new UDim2(1, 0, 0, 40) && card.Position === new UDim2(1, -20, 0, 0));
assert(card.AnchorPoint === new Vector2(1, 0.5) && card.AutomaticSize === Enum.AutomaticSize.Y);
assert(card.BackgroundColor3 === Color3.fromRGB(242, 169, 0));
const small = as<Frame>(<frame Size="33.3% 5%" Position="-8 +12" BackgroundColor3="#Fa0" />);
assert(small.Size === new UDim2(0.333, 0, 0.05, 0) && small.Position === new UDim2(0, -8, 0, 12));
assert(small.BackgroundColor3 === Color3.fromRGB(255, 170, 0));
const title = as<TextLabel>(<textlabel Font="GothamBold" TextXAlignment="Left" Text="100% 40" />);
assert(title.Font === Enum.Font.GothamBold && title.TextXAlignment === Enum.TextXAlignment.Left && title.Text === "100% 40");

// Numbers of the program, in the order they stand.
const seen: number[] = [];
function say(n: number) {
	seen.push(n);
	return n;
}
const bar = as<Frame>(<frame Size={`${say(50)}% ${say(8)}`} Position={`100%-${say(3)} -${say(4)}%`} LayoutOrder={say(5)} />);
assert(bar.Size === new UDim2(0.5, 0, 0, 8) && bar.Position === new UDim2(1, -3, -0.04, 0));
assert(seen.join(" ") === "50 8 3 4 5");

// One of several, and a value of Roblox where that is easier.
const WIDE = "100% 40";
function box(wide: boolean, size?: UDim2, color?: `#${string}`, align?: "Left" | "Right") {
	return (
		<textlabel Size={size ?? (wide ? WIDE : "50% 40")} TextColor3={color} TextXAlignment={align ?? "Center"} BackgroundColor3={wide ? new Color3() : "#fff"} />
	);
}
const wide = as<TextLabel>(box(true));
assert(wide.Size === new UDim2(1, 0, 0, 40) && wide.TextColor3 === new Color3(0, 0, 0) && wide.TextXAlignment === Enum.TextXAlignment.Center);
const narrow = as<TextLabel>(box(false, undefined, "#ff0000", "Right"));
assert(narrow.Size === new UDim2(0.5, 0, 0, 40) && narrow.TextColor3 === Color3.fromRGB(255, 0, 0));
assert(narrow.TextXAlignment === Enum.TextXAlignment.Right && narrow.BackgroundColor3 === new Color3(1, 1, 1));
assert(as<TextLabel>(box(true, UDim2.fromScale(1, 1))).Size === UDim2.fromScale(1, 1));
const HALF: Length = ".5%";
const sizes = { big: "10 20" } as const;
function mixed(ink: Color, given?: Folder, weight = "Black", hex = "ff0000", plain?: Color3) {
	return (
		<textlabel
			TextColor3={ink}
			BackgroundColor3={plain || `#${hex}`}
			Font={`Gotham${weight}` as "GothamBlack" | "GothamBold"}
			Size={given && sizes.big}
			AnchorPoint=".5 .25"
			Position={"\u0031 2"}
			corner={HALF}
		/>
	);
}
const written = as<TextLabel>(mixed("#00f"));
assert(written.TextColor3 === new Color3(0, 0, 1) && written.BackgroundColor3 === new Color3(1, 0, 0) && written.Font === Enum.Font.GothamBlack);
assert(written.Size === new UDim2() && written.AnchorPoint === new Vector2(0.5, 0.25) && written.Position === UDim2.fromOffset(1, 2));
assert(part(written, "UICorner").CornerRadius === new UDim(0.005, 0));
const values = as<TextLabel>(mixed(new Color3(0, 1, 0), new Instance("Folder"), "Bold", "fff", new Color3()));
assert(values.TextColor3 === new Color3(0, 1, 0) && values.BackgroundColor3 === new Color3() && values.Font === Enum.Font.GothamBold);
assert(values.Size === UDim2.fromOffset(10, 20));

// The six words.
const gold = Color3.fromRGB(242, 169, 0);
const shop = as<Frame>(
	<frame column="12" padding="20" corner="16" stroke={gold}>
		<frame Name="row" row={`${say(8)}`} padding="4 10%" corner={new UDim(0.5, 0)} stroke="#000" />
		<frame Name="grid" grid="80 50%" padding="1 2 3 4" stroke={{ color: "#f2a900", thickness: 2, transparency: 0.5 }} />
		<screengui Name="gaps" grid="80 90 6" />
	</frame>,
);
const column = part(shop, "UIListLayout");
assert(column.FillDirection === Enum.FillDirection.Vertical && column.Padding === new UDim(0, 12) && column.SortOrder === Enum.SortOrder.LayoutOrder);
const around = part(shop, "UIPadding");
assert(around.PaddingTop === new UDim(0, 20) && around.PaddingLeft === new UDim(0, 20) && around.PaddingBottom === new UDim(0, 20));
assert(part(shop, "UICorner").CornerRadius === new UDim(0, 16) && part(shop, "UIStroke").Color === gold);
assert(part(shop, "UIStroke").ApplyStrokeMode === Enum.ApplyStrokeMode.Border);
const row = shop.FindFirstChild("row")!;
assert(part(row, "UIListLayout").FillDirection === Enum.FillDirection.Horizontal && part(row, "UIListLayout").Padding === new UDim(0, 8));
assert(part(row, "UIPadding").PaddingTop === new UDim(0, 4) && part(row, "UIPadding").PaddingRight === new UDim(0.1, 0));
assert(part(row, "UICorner").CornerRadius === new UDim(0.5, 0) && part(row, "UIStroke").Color === new Color3());
const grid = shop.FindFirstChild("grid")!;
assert(part(grid, "UIGridLayout").CellSize === new UDim2(0, 80, 0.5, 0) && part(grid, "UIGridLayout").CellPadding === new UDim2());
const sides = part(grid, "UIPadding");
assert(sides.PaddingTop.Offset === 1 && sides.PaddingRight.Offset === 2 && sides.PaddingBottom.Offset === 3 && sides.PaddingLeft.Offset === 4);
assert(part(grid, "UIStroke").Thickness === 2 && part(grid, "UIStroke").Transparency === 0.5 && part(grid, "UIStroke").Color === gold);
assert(part(shop.FindFirstChild("gaps")!, "UIGridLayout").CellPadding === UDim2.fromOffset(6, 6));

// Only where there is something.
const soft = (corner?: UDim, line?: Color3) => as<Frame>(<frame corner={corner} stroke={line} />);
assert(soft().GetChildren().size() === 0 && soft(new UDim(0, 4)).GetChildren().size() === 1);
assert(part(soft(undefined, gold), "UIStroke").Color === gold);
const spaced = (on: boolean, wide?: Folder) => as<Frame>(<frame padding={on ? "8" : "4 2"} grid={wide && `80 80 ${say(6)}`} column={undefined} />);
seen.clear();
const near = spaced(true);
assert(near.GetChildren().size() === 1 && part(near, "UIPadding").PaddingLeft === new UDim(0, 8));
const far = spaced(false, new Instance("Folder"));
assert(part(far, "UIPadding").PaddingLeft === new UDim(0, 2) && part(far, "UIGridLayout").CellPadding === UDim2.fromOffset(6, 6) && seen.size() === 1);
const none = as<Frame>(<frame padding={undefined} grid={undefined} corner={undefined} row="8" />);
assert(none.GetChildren().size() === 1);
const color = gold;
const line = as<Frame>(<frame stroke={{ color, "thickness": 3 }} />);
assert(part(line, "UIStroke").Color === gold && part(line, "UIStroke").Thickness === 3 && part(line, "UIStroke").Transparency === 0);
