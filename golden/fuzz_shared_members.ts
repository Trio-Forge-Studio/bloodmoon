// A method of Roblox's read from a union. TypeScript has one type for it where it sees that it
// does not depend on `this`, and roblox-ts then calls it with `:` whatever its arguments do.

export function onUnion(v: Model | Part, x: number) {
	v.HasTag(`${x++}`);
	v.SetAttribute("a", x++);
	v.IsA(`${x++}` as "Part");
	v.FindFirstAncestor(`${x++}`);
	v.GetPropertyChangedSignal(`${x++}` as "Name");
	v.GetAttributes();
	return v.WaitForChild("a");
}

export function onSome(v: Model | Part | undefined, x: number) {
	v?.HasTag(`${x++}`);
	v?.SetAttribute("a", x++);
	return v!.FindFirstChild(`${x++}`);
}

export function onParameter<T extends Model | Part>(v: T, x: number) {
	v.HasTag(`${x++}`);
	v.SetAttribute("a", x++);
}

export function onBase(v: Instance | Part, x: number) {
	v.SetAttribute("a", x++);
	v.IsAncestorOf(x++ > 1 ? v : game);
}

export function onOne(v: Part, w: Part & { made: true }, x: number) {
	v.SetAttribute("a", x++);
	w.SetAttribute("a", x++);
}

export function onItems(v: Enum.KeyCode, w: Enum.KeyCode | Enum.Font, x: number) {
	v.IsA(`${x++}` as "Font");
	w.IsA(`${x++}` as "Font");
}

export function onOwn(v: Model | Folder, x: number) {
	v.ClearAllChildren();
	v.IsDescendantOf((x++, v));
}
