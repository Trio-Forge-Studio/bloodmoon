export interface World extends IterableFunction<LuaTuple<[number, string]>> {}
export class World {
	spawn() {
		return 1;
	}
}
export const world = new World();
