// A call is a macro when the symbol of what it calls says so, whatever its signature says.
import { Modding } from "@flamework/core";

class Base {
	/** @metadata macro */
	constructor(
		public tag: string,
		public id?: Modding.Generic<string, "id">,
	) {}
}
class Next extends Base {
	constructor() {
		super("next");
	}
}
/** @metadata macro */
class Asking {
	constructor(
		public tag: string,
		public id?: Modding.Generic<string, "id">,
	) {}
}
class After extends Asking {
	constructor() {
		super("after");
	}
}
/** A class with a macro for a decorator is one itself. */
@Named<string>()
class Listed {
	constructor(public id?: Modding.Generic<Base, "id">) {}
}
/** @metadata macro */
function Named<T>(id?: Modding.Generic<T, "id">) {
	return (target: object) => print(target, id);
}

class Tools {
	/** @metadata macro */
	static make<T>(id?: Modding.Generic<T, "id">) {
		return id;
	}
	static plain<T>(id?: Modding.Generic<T, "id">) {
		return id;
	}
	/** @metadata macro */
	get<T>(id?: Modding.Generic<T, "id">, text?: Modding.Generic<T, "text">) {
		return `${id}${text}`;
	}
	/** @metadata macro */
	arrow = <T>(id?: Modding.Generic<T, "id">) => id;

	/** Only one of its overloads says it. */
	pick(what: string, id?: Modding.Generic<string, "id">): string;
	/** @metadata macro */
	pick(what: number, id?: Modding.Generic<number, "id">): string;
	pick(what: unknown, id?: unknown) {
		return `${what}${id}`;
	}
}
interface Wide {
	/** @metadata macro */
	ask(what: string, id?: Modding.Generic<string, "id">): string;
}
interface Wide {
	ask(what: number, id?: Modding.Generic<number, "id">): string;
}

function chosen(what: string, id?: Modding.Generic<string, "id">): string;
/** @metadata macro */
function chosen(what: number, id?: Modding.Generic<number, "id">): string;
function chosen(what: unknown, id?: unknown) {
	return `${what}${id}`;
}
/** @metadata macro */
const both = function <T>(inner?: string, id?: Modding.Generic<T, "id">) {
	return `${inner}${id}`;
};
/** @metadata macro */
interface Callable {
	/** @metadata macro */
	<T>(id?: Modding.Generic<T, "id">): string;
}

export function made() {
	return [new Next(), new Base("b"), new Base("b", "own" as never), new Asking("a"), new After(), new Listed()];
}
export function called(tools: Tools, wide: Wide, callable: Callable, maybe?: Tools) {
	const alias = both;
	const held = {
		/** @metadata macro */
		inside: <T>(id?: Modding.Generic<T, "id">) => id,
		/** @metadata macro */
		method<T>(id?: Modding.Generic<T, "id">) {
			return id;
		},
	};
	print(Tools.make<string>(), Tools.plain<string>(), tools.get<Part>(), maybe?.get<Part>(), tools["get"]<number>());
	print(tools.arrow<string>(), tools.pick("a"), tools.pick(1), wide.ask("a"), wide.ask(1), chosen("a"), chosen(1));
	print(both<string>(both<number>()), both<string>(undefined), both<string>("x", undefined), alias<string>());
	print(both<string>(), callable<string>(), held.inside<string>(), held.method<string>());
}
// One in parentheses, and one under a `!`, have no symbol.
export function wrapped() {
	return [(both)<string>(), both!<string>()];
}
