// The lines of classes and data types. Every member is one line, in one of the forms that `README.md` lists.
import { comment, saysDefault, saysNil } from "./reference.mjs";

const RESERVED = new Set(["function", "new", "in", "class", "default", "delete", "with", "this", "enum", "import", "export", "null", "true", "false", "return", "var", "case", "for"]);
const isName = text => /^[A-Za-z_]\w*$/.test(text);
export const own = name => name.slice(name.search(/[.:]/) + 1);
const key = name => (isName(name) ? name : JSON.stringify(name));

/** `classes` has the names of the classes; `tell` hears of each place that is written on the safe side. */
export function memberWriter({ read, known, classes, tell }) {
	const mayBeNil = type => /\bundefined\b/.test(type);
	const withNil = type => (/=>/.test(type) ? `(${type}) | undefined` : `${type} | undefined`);

	/** What stands at a place that Roblox fills in. `can_be_emptied` when a program may set it to nil. */
	function given(place, text, said, can_be_emptied = false) {
		const by_hand = known.type(place);
		if (by_hand) return by_hand.type;
		const { type, isOpen, missing } = read(text);
		if (missing.length) tell(place, `nobody declares ${missing.join(", ")}`);
		else if (isOpen || type === "RBXScriptSignal") tell(place, `only says "${text}"`);
		else if (!mayBeNil(type) && type !== "void" && (classes.has(type) || saysNil(said))) {
			if (!can_be_emptied) tell(place, `may be nil: ${type}`);
			return withNil(type);
		}
		return type;
	}

	/** What stands at a place that a program fills in. */
	function wanted(place, text) {
		const by_hand = known.type(place);
		if (by_hand) return by_hand;
		const { type, isOpen, missing } = read(text);
		if (missing.length) tell(place, `nobody declares ${missing.join(", ")}`);
		else if (isOpen) tell(place, `only says "${text}"`);
		// "Engine APIs that accept user ID parameters also accept User values directly" (Player.User), and the other way round.
		const any_user = type.replace(/\bUser\b(\[\])?/, (_, list) => (list ? "(User | number)[]" : "User | number"));
		// "Luau coerces numbers and strings of enum values" (luau/type-coercion.md).
		if (/^Enum\.\w+$/.test(type)) return { type: `EnumInput<${type}>`, may: false };
		// A program may hand over a list that it only reads.
		return { type: /\[\]$/.test(any_user) && !/=>/.test(any_user) ? `readonly ${any_user}` : any_user, may: false };
	}

	function parameters(place, list, is_given) {
		const all = list.map((p, n) => {
			const at = `${place}(${p.name})`;
			// The reference calls a player an "Instance" in many places.
			const text = p.name === "player" && p.type === "Instance" ? "Player" : String(p.type);
			const is_rest = n === list.length - 1 && (/\.\.\.$/.test(p.name) || /^Tuple\b/.test(text));
			let name = p.name.replace(/\W+/g, "") || "values";
			name = name[0].toLowerCase() + name.slice(1);
			if (RESERVED.has(name)) name = `${name}_`;
			if (is_rest) {
				const item = /^Tuple<(.+)>$/.exec(text)?.[1] ?? (text === "Tuple" ? undefined : text);
				const by_hand = known.type(at)?.type;
				if (!by_hand && !item && !is_given) tell(at, 'only says "Tuple"');
				const type = by_hand ?? (item ? `${read(item).type}[]` : "unknown[]");
				return { name: `...${name}`, type, may: false, is_rest };
			}
			if (is_given) {
				const type = given(at, text, p.summary);
				return { name, type, may: false };
			}
			let { type, may } = wanted(at, text);
			if (!known.type(at)) {
				may = p.default != null || mayBeNil(type) || saysDefault(p.summary);
				if (!may && saysNil(p.summary)) type = withNil(type);
			}
			return { name, type, may };
		});
		// What may be left out has to stand behind what may not.
		let is_last = true;
		for (const p of [...all].reverse()) {
			if (p.is_rest) continue;
			if (!p.may) is_last = false;
			else if (!is_last) {
				p.may = false;
				if (!mayBeNil(p.type)) p.type = withNil(p.type);
			} else p.type = p.type.replace(/ \| undefined$/, "");
		}
		return all.map(p => `${p.name}${p.may ? "?" : ""}: ${p.type}`).join(", ");
	}

	function result(place, returns, is_given = true) {
		const at = `${place}()`;
		const list = returns ?? [];
		if (list.length > 1) {
			return known.type(at)?.type ?? `LuaTuple<[${list.map(r => read(String(r.type)).type).join(", ")}]>`;
		}
		if (list.length === 0) return known.type(at)?.type ?? "void";
		const text = String(list[0].type);
		if (!is_given) {
			if (known.type(at)) return known.type(at).type;
			const { type, isOpen, missing } = read(text);
			if (isOpen || missing.length) tell(at, `only says "${text}"`);
			return type;
		}
		return given(at, text, list[0].summary);
	}

	/** The lines of a member: `write` gives its only line when nothing is said by hand. */
	function member(thing, write) {
		if (known.isOut(thing.name)) return "";
		const lines = known.lines(thing.name) ?? [write()];
		return comment("\t", thing) + lines.map(line => `\t${line};\n`).join("");
	}

	return {
		property: (m, is_fixed) => member(m, () => `${is_fixed ? "readonly " : ""}${key(own(m.name))}: ${given(m.name, String(m.type), m.summary, !is_fixed)}`),
		method: m => member(m, () => `${key(own(m.name))}(${parameters(m.name, m.parameters, false)}): ${result(m.name, m.returns)}`),
		event: m => member(m, () => `readonly ${key(own(m.name))}: RBXScriptSignal<(${parameters(m.name, m.parameters, true)}) => void>`),
		callback: m => member(m, () => `${key(own(m.name))}: ((${parameters(m.name, m.parameters, true)}) => ${result(m.name, m.returns, false)}) | undefined`),
		/** A function that belongs to the type and not to a value. */
		fixed: m => member(m, () => `readonly ${key(own(m.name))}: (${parameters(m.name, m.parameters, false)}) => ${result(m.name, m.returns)}`),
		maker: (m, type) =>
			member(m, () =>
				own(m.name) === "new"
					? `new (${parameters(m.name, m.parameters, false)}): ${type}`
					: `readonly ${key(own(m.name))}: (${parameters(m.name, m.parameters, false)}) => ${type}`,
			),
	};
}
