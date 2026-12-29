// What we say by hand where the reference leaves something open. Each line of `known/*.txt` is about one place:
//
//     Player.Character: Model | undefined          a property, a parameter of an event or a method, a result
//     Players.PlayerAdded(player): Player
//     Humanoid:MoveTo(part)?: BasePart             `?` when it may be left out
//     Camera:WorldToScreenPoint(): LuaTuple<[Vector3, boolean]>
//     Instance:IsA = IsA<T extends keyof Instances>(className: T): this is Instances[T]
//     Pages = interface Pages<T = unknown> extends RBXObject
//     Workspace.Old -                              left out
//     ValueBase.+ = Value: unknown                 a line more than the reference has
//     RaycastParams.* = writable                   a data type whose properties a program sets
//
// `=` replaces the whole line, and twice for one place gives two. `#` begins a comment. A line about a place that the reference
// does not have stops the script.
import fs from "node:fs";
import path from "node:path";

const LINE = /^([\w ]+(?:[.:][\w *+"]+)?(?:\([^)]*\))?)(\??)(?:: (.+)| = (.+)| (-))$/;

export function readKnown(folder) {
	const types = new Map();
	const lines = new Map();
	const out = new Set();
	const from = new Map();
	const files = fs.readdirSync(folder).filter(f => f.endsWith(".txt")).sort();
	for (const file of files) {
		const text = fs.readFileSync(path.join(folder, file), "utf8").split("\n");
		text.forEach((raw, n) => {
			const line = raw.replace(/(^|\s+)#.*$/, "").trim();
			if (!line) return;
			const at = `${file}:${n + 1}`;
			const found = LINE.exec(line);
			if (!found) throw new Error(`${at}: cannot read "${line}"`);
			const [, place, may, type, whole, none] = found;
			if (from.has(place) && !(whole && lines.has(place))) throw new Error(`${at}: ${place} is also in ${from.get(place)}`);
			from.set(place, at);
			if (none) out.add(place);
			else if (whole) lines.set(place, [...(lines.get(place) ?? []), whole]);
			else types.set(place, { type, may: may === "?" });
		});
	}
	const used = new Set();
	const ask = map => place => {
		if (map.has(place)) used.add(place);
		return map.get(place);
	};
	return {
		type: ask(types),
		lines: ask(lines),
		isOut: place => out.has(place) && Boolean(used.add(place)),
		/** The places that nobody asked for. */
		unused: () => [...from].filter(([place]) => !used.has(place)).map(([place, at]) => `${at}: the reference has no ${place}`),
	};
}
