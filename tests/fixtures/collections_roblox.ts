declare const list: string[];
declare const set: Set<string>;
declare const map: Map<string, number>;
declare const record: Record<string, number>;
declare const value: unknown;

export {};

for (const [key, item] of pairs(list)) print(key, item);
for (const [index, item] of ipairs(list)) print(index, item);
for (const [item] of pairs(set)) print(item);
for (const [key, count] of pairs(map)) print(key, count);
for (const [key, count] of pairs(record)) print(key, count);
for (const entry of pairs(record)) print(entry);
for (const [word, rest] of string.gmatch("a b", "(%a)(.*)")) print(word, rest);
for (const child of game.GetService("Workspace").GetChildren()) print(child.Name);
print([...pairs(map)], [...game.GetDescendants()].size());

const part = new Instance("Part");
part.Parent = game.GetService("Workspace");
if (typeIs(value, "Instance") && classIs(value, "Part")) print(value.Size.add(new Vector3(1, 2, 3)));
if (typeIs(value, "table")) print(value);
if (typeIs(value, "EnumItem")) print(value.Name);
const params = new RaycastParams();
params.FilterDescendantsInstances = game.GetService("Players").GetPlayers().mapFiltered((p) => p.Character);
const at = new CFrame(0, 1, 0).mul(new CFrame(part.Position)).mul(new Vector3());
print(at.div(2), part.Position.idiv(2), new UDim2().add(new UDim2(1, 0, 1, 0)));
print(map.size(), "text".size(), "a,b".split(",").join(", "), string.format("%d", 1), next(map));
const [found, ending] = "text".find("x");
print(found, ending, "abc".sub(1, 2).upper(), (5).idiv(2));
part.Touched.Connect((other) => print(other.Name));
