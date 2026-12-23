// inventory with nested generics, getters through methods, enums, namespaces
const enum Slot { Head, Body, Feet = 10 }
enum Rarity { Common = "common", Rare = "rare" }
namespace Items {
	export interface Base { readonly id: string; readonly slot?: Slot; rarity: Rarity }
	export type Factory<T extends Base = Base> = (owner: Player) => T;
	const registry = new Map<string, Factory>();
	export function register<T extends Base>(id: string, make: Factory<T>) { registry.set(id, make); return make; }
	export const get = (id: string) => registry.get(id);
	export const all = () => { const out: string[] = []; registry.forEach((_, k) => out.push(k)); return out; };
}
interface Hat extends Items.Base { slot: Slot.Head; mesh: Accessory }
const hat = Items.register<Hat>("hat", (owner) => {
	const mesh = new Instance("Accessory");
	mesh.Name = `${owner.Name}Hat`;
	mesh.AttachmentPoint = new CFrame(0, 0.5, 0);
	return { id: "hat", slot: Slot.Head, rarity: Rarity.Rare, mesh };
});
function equip(player: Player, id: string): boolean {
	const made = Items.get(id)?.(player);
	if (made === undefined) return false;
	const humanoid = player.Character?.FindFirstChildOfClass("Humanoid");
	if (made.slot === Slot.Head && "mesh" in made) humanoid?.AddAccessory(made.mesh as Accessory);
	else if (made.rarity === Rarity.Common) print("plain");
	return humanoid !== undefined;
}
for (const player of game.GetService("Players").GetPlayers()) if (equip(player, "hat")) print(hat(player).mesh.Name);
print(Items.all().join(", "), Rarity.Common, Slot.Feet);
const attributes = new Instance("Part");
attributes.SetAttribute("Power", 5);
const power = attributes.GetAttribute("Power");
if (typeIs(power, "number")) print(power + 1);
const attrs = attributes.GetAttributes() as Map<string, AttributeValue>;
for (const [k, v] of attrs) print(k, typeIs(v, "Color3") ? v.R : v);
attributes.GetAttributeChangedSignal("Power").Connect(() => print(attributes.GetAttribute("Power")));
attributes.AttributeChanged.Connect((name) => print(name.size()));
const { X: x, Y: y } = attributes.Position, [r, g, b] = [attributes.Color.R, attributes.Color.G, attributes.Color.B];
print(x + y, r + g + b);
let speed = 5; speed **= 2; speed %= 7; speed <<= 1; speed ||= 3; print(speed);
attributes.Size = attributes.Size.mul(2).add(new Vector3(1, 0, 0)).div(new Vector3(2, 2, 2));
attributes.CFrame = attributes.CFrame.add(attributes.CFrame.LookVector.mul(4)).mul(CFrame.fromAxisAngle(Vector3.yAxis, math.pi));
attributes.Transparency += 0.1;
attributes.Name += "x";
const material = attributes.Material;
switch (material) {
	case Enum.Material.Wood: case Enum.Material.WoodPlanks: print("wood"); break;
	case Enum.Material.Neon: { const l = new Instance("PointLight"); l.Parent = attributes; l.Color = attributes.Color; break; }
	default: print(material.Name, material.Value, material.EnumType === Enum.Material);
}
