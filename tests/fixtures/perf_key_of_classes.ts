// What every class of Roblox has: hundreds of sets of names, met with each other.
type Shared = keyof CreatableInstances[keyof CreatableInstances];

export const shared: Array<Shared> = ["Name", "Parent", "ClassName"];

export function read(object: CreatableInstances[keyof CreatableInstances], key: "Name" | "ClassName"): string {
	return object[key];
}
