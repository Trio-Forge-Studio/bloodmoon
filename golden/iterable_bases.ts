// Interfaces and classes built on an `IterableFunction` of tuples, like the `World` of matter.
interface Rows extends IterableFunction<LuaTuple<[number, Map<string, number>]>> {}
interface World extends IterableFunction<LuaTuple<[id: number, data: Map<string, number>]>> {}
declare class World {
	size(): number;
}
interface Names extends IterableFunction<string> {}
interface Deep extends Rows {}
type Mixed = Rows & { extra: number };

export function all(rows: Rows, world: World, names: Names, deep: Deep, mixed: Mixed) {
	for (const [id, data] of rows) print(id, data);
	for (const [id, data] of world) print(id, data.size(), world.size());
	for (const row of world) print(row);
	for (const row of deep) print(row[0]);
	for (const name of names) print(name);
	for (const [id] of mixed) print(id);
	const [first, second] = world;
	const [one] = mixed;
	const list = [...world, ...rows];
	const more = [...names];
	return [first, second, one, list, more];
}

export function bound<T extends LuaTuple<[number, string]>, W extends World>(steps: IterableFunction<T>, world: W) {
	for (const [id, name] of steps) print(id, name);
	for (const step of steps) print(step);
	for (const step of world) print(step);
}
