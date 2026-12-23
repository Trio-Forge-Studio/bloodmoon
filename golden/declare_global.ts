// A module can add to the global names, and to global interfaces.
interface Own {
	kept: number;
}

declare global {
	interface GlobalOwner {
		own: Own;
	}
	interface GlobalOwner {
		made: Pair<string>;
	}
	function makeOwner(value: number): GlobalOwner;
	const globalLimit: number;
	let globalLevel: number;
	type Pair<T> = [T, T];
	namespace GlobalTools {
		function twice(n: number): number;
	}
	class GlobalThing {
		size: number;
		constructor(size: number);
	}
	const enum GlobalKind {
		One = 1,
	}
}

const pair: Pair<number> = [globalLimit, globalLimit + 1];
const owner = makeOwner(pair[0]);
export const kept = owner.own.kept + owner.made[1].size();
export const tools = GlobalTools.twice(kept);
export const thing = new GlobalThing(GlobalKind.One).size;
export function raise() {
	globalLevel += 1;
	// What it declares itself hides the global name.
	const globalLimit = "own";
	return globalLimit;
}
