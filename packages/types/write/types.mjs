// Turns a type as the reference writes it, `List<Enum.Font>`, `(number) -> ()`, `{ Text: string }?`, into TypeScript.

const WORDS = {
	bool: "boolean",
	boolean: "boolean",
	float: "number",
	double: "number",
	int: "number",
	int64: "number",
	number: "number",
	string: "string",
	buffer: "buffer",
	thread: "thread",
	table: "object",
	nil: "undefined",
	any: "unknown",
	Variant: "unknown",
	Array: "unknown[]",
	Dictionary: "object",
	Map: "object",
	Tuple: "LuaTuple<unknown[]>",
	Function: "Callback",
	function: "Callback",
	Instances: "Instance[]",
	Object: "RBXObject",
	ContentId: "string",
	BinaryString: "string",
	ProtectedString: "string",
	OptionalCoordinateFrame: "CFrame | undefined",
};
/** What says too little: it needs a line in `known/`. */
const OPEN = new Set(["Variant", "Array", "Dictionary", "Map", "Tuple", "Function", "function", "any", "table"]);

/** `names` says what a name means: a TypeScript name, or nothing when nobody declares it. */
export function typeReader(names) {
	return text => {
		const words = text.match(/->|\.\.\.|[\w.]+|[{}()[\]<>?|:,]/g) ?? [];
		let i = 0;
		let isOpen = false;
		const missing = [];
		const take = word => (words[i] === word ? Boolean(++i) : false);
		const need = word => {
			if (!take(word)) throw new Error(`cannot read the type "${text}"`);
		};
		const union = () => {
			const parts = [one()];
			while (take("|")) parts.push(one());
			return parts.join(" | ");
		};
		const inBrackets = t => (/ \| |=>/.test(t) ? `(${t})` : t);
		const one = () => {
			let t = simple();
			while (take("?")) t = `${/=>/.test(t) ? `(${t})` : t} | undefined`;
			return t;
		};
		const simple = () => {
			if (take("(")) {
				const parts = [];
				while (!take(")")) {
					parts.push(union());
					take(",");
				}
				if (!take("->")) return parts.length === 0 ? "void" : parts.length === 1 ? parts[0] : `LuaTuple<[${parts.join(", ")}]>`;
				const back = one();
				return `(${parts.map((p, n) => `${"abcdef"[n]}: ${p}`).join(", ")}) => ${back}`;
			}
			if (take("{")) {
				if (take("[")) {
					const key = union();
					need("]");
					need(":");
					const value = union();
					need("}");
					return `Map<${key}, ${value}>`;
				}
				if (words[i + 1] === ":") {
					const fields = [];
					while (!take("}")) {
						const name = words[i++];
						need(":");
						const value = union();
						fields.push(value.endsWith(" | undefined") ? `${name}?: ${value.slice(0, -12)}` : `${name}: ${value}`);
						take(",");
					}
					return `{ ${fields.join("; ")} }`;
				}
				const item = union();
				need("}");
				return `${inBrackets(item)}[]`;
			}
			const word = words[i++];
			if ((word === "List" || word === "Array") && take("<")) {
				const item = union();
				need(">");
				return `${inBrackets(item)}[]`;
			}
			if (word === "Tuple" && take("<")) {
				const item = union();
				need(">");
				return `LuaTuple<${inBrackets(item)}[]>`;
			}
			if (OPEN.has(word)) isOpen = true;
			const known = Object.hasOwn(WORDS, word) ? WORDS[word] : names(word);
			if (!known) missing.push(word);
			return known ?? "unknown";
		};
		const type = union();
		if (i !== words.length) throw new Error(`cannot read the type "${text}"`);
		return { type, isOpen, missing };
	};
}
