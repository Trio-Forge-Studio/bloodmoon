// The examples with parts of Roblox of the website's page "How TypeScript becomes Luau".

export function buildTower(height: number) {
	const part = new Instance("Part");
	part.Size = new Vector3(4, height, 4);
	part.Position = part.Position.add(new Vector3(0, height / 2, 0));
	part.Parent = game.GetService("Workspace");
	return part;
}

export function onTouch(part: Part) {
	part.Touched.Connect((hit) => {
		print(`${hit.Name} touched it`);
	});
}

export function healthOf(player: Player) {
	const humanoid = player.Character?.FindFirstChildOfClass("Humanoid");
	return humanoid?.Health ?? 0;
}

export function describe(value: unknown) {
	if (typeIs(value, "number")) return `a number, ${value}`;
	return "something else";
}
