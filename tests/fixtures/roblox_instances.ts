export function build(parent: Instance) {
	const part = new Instance("Part");
	part.Name = "Block";
	part.Size = new Vector3(1, 2, 3);
	part.CFrame = new CFrame(0, 5, 0).mul(CFrame.Angles(0, math.rad(90), 0));
	part.Color = Color3.fromRGB(255, 0, 0);
	part.Material = Enum.Material.Neon;
	part.Anchored = true;
	part.Parent = parent;
	const light = new Instance("PointLight", part);
	light.Brightness = part.Size.X * 2;
	return part;
}

export function count(root: Instance) {
	let parts = 0;
	for (const child of root.GetChildren()) {
		if (child.IsA("BasePart")) {
			parts += child.Size.Magnitude > 1 ? 1 : 0;
		} else if (classIs(child, "Folder")) {
			parts += count(child);
		}
	}
	return parts;
}

interface Gui extends ScreenGui {
	Frame: Frame & {
		Title: TextLabel;
		Close: TextButton;
	};
}

export function open(gui: Gui) {
	gui.Enabled = true;
	gui.Frame.Title.Text = "Hello";
	gui.Frame.Close.Activated.Connect(() => {
		gui.Enabled = false;
	});
	return gui.Frame.WaitForChild("Title") as TextLabel;
}
