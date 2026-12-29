export function show(value: unknown) {
	if (typeIs(value, "Vector3")) return value.X + value.Y;
	if (typeIs(value, "Instance")) return value.Name;
	if (typeIs(value, "string")) return value.size();
	if (typeIs(value, "table")) return next(value)[0];
	if (typeIs(value, "function")) return value;
	return typeOf(value);
}

export function sum(limit: number) {
	let total = 0;
	for (const i of $range(1, limit)) total += i;
	for (const i of $range(limit, 1, -2)) total -= i;
	return total;
}

export function pressed(input: InputObject): input is InputObject & { KeyCode: Enum.KeyCode.E } {
	return input.KeyCode === Enum.KeyCode.E;
}

export function kind(material: Enum.Material) {
	switch (material) {
		case Enum.Material.Wood:
			return "wood";
		case Enum.Material.Neon:
			return "neon";
		default:
			return material.Name;
	}
}

for (const item of Enum.KeyCode.GetEnumItems()) print(item.Name, item.Value);

const [ok, result] = pcall(() => 1 + 1);
if (ok) print(result);
const [found] = string.find("abc", "b");
print(found, os.clock(), utf8.char(65), bit32.band(6, 3));
