const TweenService = game.GetService("TweenService");
const CollectionService = game.GetService("CollectionService");
const Debris = game.GetService("Debris");

const COLORS = {
	red: Color3.fromRGB(255, 0, 0),
	green: Color3.fromHex("#00ff00"),
	blue: Color3.fromHSV(0.6, 1, 1),
} as const satisfies Record<string, Color3>;
type ColorName = keyof typeof COLORS;

function button(parent: GuiObject | ScreenGui, text: string, color: ColorName, order = 0) {
	const b = new Instance("TextButton");
	b.Size = UDim2.fromScale(1, 0.1);
	b.Position = new UDim2(0, 0, 0, order * 40);
	b.BackgroundColor3 = COLORS[color];
	b.Text = text;
	b.Font = Enum.Font.GothamBold;
	b.TextSize = 14;
	b.LayoutOrder = order;
	b.AnchorPoint = new Vector2(0.5, 0.5);
	b.AutomaticSize = Enum.AutomaticSize.X;
	const corner = new Instance("UICorner");
	corner.CornerRadius = new UDim(0, 8);
	corner.Parent = b;
	b.Parent = parent;
	return b;
}

function fade(object: GuiObject, to: number, time = 0.3) {
	const info = new TweenInfo(time, Enum.EasingStyle.Quad, Enum.EasingDirection.Out, 0, false, 0);
	const goal: Partial<ExtractMembers<GuiObject, Tweenable>> = { BackgroundTransparency: to };
	const tween = TweenService.Create(object, info, goal);
	tween.Completed.Once((state) => {
		if (state === Enum.PlaybackState.Completed) object.Visible = to < 1;
	});
	tween.Play();
	return tween;
}

const gui = new Instance("ScreenGui");
gui.ResetOnSpawn = false;
const names: ColorName[] = ["red", "green", "blue"];
const buttons = names.map((name, i) => button(gui, name.upper(), name, i));
buttons.forEach((b) => {
	b.MouseEnter.Connect(() => fade(b, 0.5));
	b.MouseLeave.Connect(() => fade(b, 0));
	b.Activated.Connect((input, clicks) => {
		print(input.KeyCode.Name, clicks);
		Debris.AddItem(b, 1);
	});
});

for (const door of CollectionService.GetTagged("Door")) {
	if (!door.IsA("Model") || !door.PrimaryPart) continue;
	const prompt = door.PrimaryPart.FindFirstChildOfClass("ProximityPrompt") ?? new Instance("ProximityPrompt", door.PrimaryPart);
	prompt.ActionText = "Open";
	prompt.Triggered.Connect((who) => {
		const open = door.GetAttribute("open") as boolean | undefined;
		door.SetAttribute("open", !open);
		TweenService.Create(door.PrimaryPart!, new TweenInfo(1), {
			CFrame: door.GetPivot().mul(CFrame.Angles(0, math.rad(open ? -90 : 90), 0)),
			Transparency: 0.2,
		}).Play();
		print(`${who.DisplayName} ${open ? "closed" : "opened"} ${door.GetFullName()}`);
	});
}
