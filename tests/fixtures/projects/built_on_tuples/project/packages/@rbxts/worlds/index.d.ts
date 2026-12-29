// A class that an interface of the same name makes something to loop over, as libraries of entities have.
export interface World extends IterableFunction<LuaTuple<[number, Map<string, number>]>> {}
export class World {
	spawn(): number;
}
export interface Planet extends IterableFunction<LuaTuple<[number, string]>> {}
export class Planet {
	spawn(): number;
}
