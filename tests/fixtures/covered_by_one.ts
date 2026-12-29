// A test against every class of Roblox. In the `if`, a value is one of hundreds of classes, and one of them, `Instance`, covers all others.
export function highest<T extends Instance>(instance: Instance, className: string): T | undefined {
	let current: Instance | undefined = instance;
	let found: T | undefined;
	while (current) {
		if (current.IsA(className as keyof Instances)) {
			found = current as T;
		}
		current = current.Parent;
	}
	return found;
}

export function named(instance: Instance, className: string): string {
	if (instance.IsA(className as keyof Instances)) print(instance.Name);
	return instance.Name;
}

export function run() {
	const outer = new Instance("Folder");
	outer.Name = "outer";
	const model = new Instance("Model");
	model.Name = "model";
	model.Parent = outer;
	const inner = new Instance("Folder");
	inner.Name = "inner";
	inner.Parent = model;
	print(highest(inner, "Folder")?.Name, highest(inner, "Model")?.Name, highest(inner, "Sound")?.Name);
	print(named(inner, "Folder"), named(inner, "Model"));
}
