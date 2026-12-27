// Members of a namespace, and of the type of `globalThis`, read, written and called by their key.
declare global {
	var held: number;
	function made(by: number): number;
}
namespace Store {
	export let count = 2;
	export let label = "a";
	export let maybe: number | undefined;
	export let size: () => number = () => 1;
	export let place = { x: 1 };
	export const fixed = 7;
	export function add(by: number) {
		count += by;
		return count;
	}
	export namespace Inner {
		export let deep = 1;
	}
}

export function writes() {
	Store["count"] = 3;
	Store["count"]++;
	const before = Store["count"]++;
	const after = ++Store["count"];
	Store["count"] += Store["fixed"];
	Store["label"] += "b";
	const given = (Store["label"] = Store["label"] + "c");
	Store["maybe"] ??= 5;
	Store["place"]["x"] = 4;
	Store["place"].x += 1;
	Store["Inner"]["deep"] = 9;
	Store.Inner["deep"] -= 1;
	[Store["maybe"]] = [Store["maybe"] + 1];
	Store["size"] = () => 12;
	return [before, after, Store["count"], Store["label"], given, Store["maybe"], Store["place"]["x"], Store.Inner.deep, Store["size"](), Store["add"](1)];
}

export function keys(key: "count" | "maybe") {
	Store[key] = 1;
	const name = "label";
	Store[name] = "z";
	return [Store.count, Store.maybe, Store.label];
}

export function others(all: typeof globalThis) {
	all["held"] = 1;
	all["held"] += 2;
	all["held"]++;
	return all["held"] + all["made"](all["held"]);
}
