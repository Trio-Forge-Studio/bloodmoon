// rules: roblox-ts/size-method, roblox-ts/prefer-get-players [{ "validateType": true }], roblox-ts/misleading-lua-tuple-checks, roblox-ts/no-object-math, roblox-ts/prefer-task-library
// fixes differ: the plugin takes a type of the program's own called `Vector3` for that of Roblox, and a `wait` with other parameters too.
declare global {
	namespace Mine {
		interface Map<K, V> {
			size: number;
			key: K;
			value: V;
		}
		interface Players {
			GetChildren(): Array<Instance>;
			GetPlayers(): Array<Player>;
		}
		interface Vector3 {
			X: number;
		}
		type Pair = LuaTuple<[number, number]>;
		interface IterableFunction<T> extends Array<T> {}
	}
	interface ReadonlyMap<K, V> {
		mine: [K, V];
	}
	interface Vector3 {
		mine: number;
	}
	function wait(why: string): void;
}
declare const mine: Mine.Map<string, number>;
declare const added: ReadonlyMap<string, number>;
declare const players: Mine.Players;
declare const vector: Mine.Vector3;
declare const real: Vector3;
declare const each: Mine.IterableFunction<Mine.Pair>;
export const sizes = [mine.size, added.size()];
players.GetChildren();
export const sums = [vector.add(vector), real.add(real)];
for (const pair of each) print(pair);
task.wait("a");
