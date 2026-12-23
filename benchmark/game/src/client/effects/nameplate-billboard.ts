/** A name, and a title under it, over a character or a shopkeeper. */
export class NameplateBillboard {
	private readonly gui: BillboardGui;
	private readonly name: TextLabel;
	private readonly title: TextLabel;

	constructor(model: Model) {
		this.gui = new Instance("BillboardGui");
		this.gui.Name = "Nameplate";
		this.gui.Size = UDim2.fromOffset(160, 40);
		this.gui.StudsOffset = new Vector3(0, 3, 0);
		this.gui.MaxDistance = 80;
		this.name = this.line(0, 18, true);
		this.title = this.line(20, 13, false);
		this.gui.Adornee = (model.FindFirstChild("Head") as BasePart | undefined) ?? model.PrimaryPart;
		this.gui.Parent = model;
	}

	set(name: string, title?: string) {
		this.name.Text = name;
		this.title.Text = title ?? "";
		this.title.Visible = title !== undefined && title !== "";
	}

	destroy() {
		this.gui.Destroy();
	}

	private line(y: number, size: number, bold: boolean) {
		const label = new Instance("TextLabel");
		label.BackgroundTransparency = 1;
		label.Position = UDim2.fromOffset(0, y);
		label.Size = new UDim2(1, 0, 0, size + 2);
		label.TextSize = size;
		label.FontFace = Font.fromEnum(bold ? Enum.Font.GothamBold : Enum.Font.Gotham);
		label.TextColor3 = bold ? new Color3(1, 1, 1) : Color3.fromRGB(255, 210, 120);
		label.TextStrokeTransparency = 0.5;
		label.Parent = this.gui;
		return label;
	}
}
