// For the names that Luau itself has, `typeIs` asks `type`: a value of Roblox is "userdata", and what `typeOf` calls it.
const folder = new Instance("Folder");
print("Instance:", typeIs(folder, "userdata"), typeIs(folder, "Instance"), typeIs(folder, "table"), typeOf(folder));
print("Vector3:", typeIs(Vector3.one, "vector"), typeIs(Vector3.one, "Vector3"), typeIs(Vector3.one, "userdata"));
print("Color3:", typeIs(new Color3(), "userdata"), typeIs(new Color3(), "Color3"));
print("others:", typeIs(1, "userdata"), typeIs({}, "userdata"), typeIs(undefined, "userdata"), typeIs("", "vector"));
export {};
