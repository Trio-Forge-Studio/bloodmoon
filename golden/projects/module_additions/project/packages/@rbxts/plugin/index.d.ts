import { World } from "@rbxts/world";
declare module "@rbxts/world" {
	interface World<T> { plug(this: World<T>, times: number): T[] }
	const plugged: boolean;
	class Extra { extra: number }
	type Pair<T> = [T, Options];
}
export declare function install(world: World): void;
