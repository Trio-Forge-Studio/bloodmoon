// Records whose keys are numbers or strings with a brand, as the entities of jecs are.
type Entity<T = unknown> = number & { readonly __type: T };
type Name = string & { readonly __name: true };
const place = 1 as Entity<{ at: Vector3 }>;
const health = 2 as Entity<{ left: number }>;
const all: Record<Entity, string> = {};
const some: { [K in typeof place | typeof health]?: string } = {};
const names: Record<Name, number> = {};
const key = "a" as Name;

all[place] = "place";
some[health] = "health";
names[key] = 3;
function show(which: typeof place | typeof health) {
	print(all[which], some[which], names[key]);
	const made = { [which]: [which] };
	print(made[which]?.size());
}
show(place);
show(health);
