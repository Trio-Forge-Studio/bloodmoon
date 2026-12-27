// rules: @typescript-eslint/no-deprecated [{ "allow": ["old", "Held", { "from": "package", "package": "@rbxts/types", "name": ["AddToFilter", "FilterType", "Model"] }, { "from": "file", "name": ["Fresh", "mine"] }, { "from": "lib", "name": "string" }] }]
declare function use(...of: Array<unknown>): void;
/** @deprecated by its name */
declare const old: number;
/** @deprecated by its type */
declare const text: string;
/** @deprecated a number */
declare const count: number;
interface Fresh {
	/** @deprecated of an allowed type, which counts in brackets */
	was: number;
	/** @deprecated a type */
	held?: Fresh;
}
/** @deprecated by a name */
interface Held { a: 1 }
declare const f: Fresh;
/** @deprecated by a name of the file */
declare const mine: number;
/** @deprecated from Roblox */
declare const model: Model;
/** @deprecated from Roblox too */
declare const part: Part;
declare const held: Held;
use(old, text, count, f.was, f["was"], f.held, mine, model, part, held);
const given: Fresh = { was: 1 };
use(given);
const params = new RaycastParams();
params.FilterType = Enum.RaycastFilterType.Include;
params.FilterDescendantsInstances = [];
params.AddToFilter([]);
params["FilterType"] = Enum.RaycastFilterType.Include;
