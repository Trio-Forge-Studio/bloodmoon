// Members of the same name that meet in one type, by `&`, `extends`, two declarations of an
// interface or type parameters, for `matrix.mjs`. Which signature a call takes shows in the Luau:
// `:` or `.`, a LuaTuple or not, a macro or not. Drawn by chance, without end.
import { HEAD } from "./places.mjs";

export const total = Infinity;

/** What a signature takes, and arguments that fit it. */
const TAKES = {
	number: ["1", "x", "x++"], string: ["\"k\"", "s"], "\"a\"": ["\"a\""], boolean: ["true", "x > 1"], unknown: ["u", "1", "s"], "number | string": ["1", "s"],
	O: ["o"], "number[]": ["xs", "[1]", "[]"], "() => void": ["() => {}", "() => x"], "(y: number) => number": ["y => y", "(y: number) => y + x"], "{ n: number }": ["{ n: 1 }", "o"], "readonly unknown[]": ["xs", "[1, s]"],
};
const GIVES = ["number", "string", "void", "LuaTuple<[number, string]>", "LuaTuple<[number, string]>", "boolean | undefined", "O", "LuaTuple<[number, string]> | undefined", "number[]", "unknown"];
/** Types with macros and methods of their own: a member that others are added to, and what it takes. */
const LIBRARY = {
	"number[]": [["push", "1"], ["size", ""], ["includes", "1"], ["join", "s"], ["pop", ""], ["forEach", "y => print(y)"]], "Map<string, number>": [["get", "s"], ["set", "s, 1"], ["has", "s"], ["delete", "s"]], "Set<number>": [["add", "1"], ["has", "x"], ["size", ""]],
	string: [["size", ""], ["sub", "1, 2"], ["find", "s"], ["byte", "1"]], Instance: [["IsA", "\"Part\""], ["GetChildren", ""], ["Clone", ""], ["FindFirstChild", "s"]], Vector3: [["add", "Vector3.one"], ["Dot", "Vector3.one"], ["mul", "2"]], "Promise<number>": [["andThen", "y => y"], ["await", ""]], CFrame: [["mul", "new CFrame()"], ["GetComponents", ""]],
};
/** Classes of Roblox, and methods of theirs with arguments that have an effect: whether the method is
 * read before those shows in the Luau. */
const CLASSES = ["Instance", "Part", "Model", "BasePart", "Folder", "Player", "Humanoid", "Workspace", "Script", "GuiObject", "Tool"];
const METHODS = [
	["FindFirstChild", ["`${x++}`", "pick()", "(s = \"b\")"]], ["IsA", ["(s = \"b\") as \"Part\"", "pick() as \"Part\""]], ["HasTag", ["`${x++}`", "pick()"]], ["SetAttribute", ["\"a\", x++", "pick(), x++"]], ["GetAttribute", ["`${x++}`"]],
	["WaitForChild", ["pick()", "pick(), x++", "\"a\", x++"]], ["IsDescendantOf", ["x++ > 1 ? v : game", "v"]], ["GetPropertyChangedSignal", ["`${x++}` as \"Name\""]], ["FindFirstAncestorOfClass", ["pick() as \"Model\""]], ["Clone", [""]], ["GetChildren", [""]], ["FindFirstChildWhichIsA", ["pick() as \"Part\", x++ > 1"]],
];
const OWN = ["interface A { FindFirstChild(name: string): number }", "interface A { extra: number }", "interface A extends Instance { extra: number }", "interface A extends Part { IsA(name: string): boolean }", "interface A extends Model { this(): this }"];

/** Uses of the call `C`, and of the member `M` alone. */
const CALLS = ["return C;", "use(C);", "C;", "const [p, q] = C as never as LuaTuple<[number, string]>; use(p, q);", "const [p] = C; use(p);", "const w = C; use(w);", "use([C]);", "use(C === undefined);", "if (C) use(x);", "use(...[C]);", "use((C as unknown) ?? 1);", "return `${C}`;", "return C[0];", "for (const y of [C]) use(y);", "const f = () => C; use(f());", "use(x > 1 ? C : 1);", "use({ a: C });"];
const ALONE = ["use(M);", "const f = M; use(f);", "const { m: f } = v; use(f);", "use(M !== undefined);"];

export function files({ from, count, random }) {
	return Array.from({ length: count }, (_, i) => {
		const rand = random((from + i) * 7919 + 11);
		const chance = p => rand() < p;
		const pick = list => list[Math.floor(rand() * list.length)];
		const some = (least, most) => least + Math.floor(rand() * (most - least + 1));

		/** The members called `name` of one side, each with a signature or more; `given` gets arguments. */
		const members = (name, given, self, open) => {
			const signature = () => {
				const takes = Array.from({ length: pick([0, 1, 1, 1, 2]) }, () => pick(Object.keys(TAKES)));
				const type = chance(0.15) ? "T" : undefined;
				const params = takes.map((t, j) => `a${j}${j === takes.length - 1 && chance(0.15) ? "?" : ""}: ${type && j === 0 ? "T" : open && chance(0.3) ? "G" : t}`);
				if (chance(0.06)) params.push("...rest: number[]");
				if (chance(0.12)) params.unshift(`this: ${pick(["void", self, "unknown"])}`);
				given.push(takes.map(t => pick(TAKES[t])).join(", "));
				return [`${type ? "<T>" : ""}(${params.join(", ")})`, type && chance(0.4) ? "T" : open && chance(0.2) ? "G" : pick(GIVES)];
			};
			const mark = chance(0.08) ? "?" : "";
			const form = pick(["method", "method", "method", "property", "property", "both", "literal", "readonly"]);
			if (form === "method") return Array.from({ length: some(1, 3) }, signature).map(([p, r]) => `${name}${mark}${p}: ${r};`).join(" ");
			if (form === "literal") return `${name}: { ${Array.from({ length: some(1, 3) }, signature).map(([p, r]) => `${p}: ${r};`).join(" ")} };`;
			if (form === "both") return `${name}${mark}: ${[signature(), signature()].map(([p, r]) => `(${p} => ${r})`).join(" & ")};`;
			const [p, r] = signature();
			return `${form === "readonly" ? "readonly " : ""}${name}${mark}: ${p} => ${r};`;
		};

		const uses = Array.from({ length: 60 }, () => {
			if (chance(0.2)) {
				const [method, args] = pick(METHODS);
				const classes = Array.from({ length: some(1, 3) }, () => pick(CLASSES));
				const own = chance(0.35) ? pick(OWN) : "";
				if (own) classes.push("A");
				const type = classes.join(own && !own.includes("extends") ? " & " : pick([" | ", " | ", " | ", " & "]));
				const shape = pick(["(v: T)", "<U extends T>(v: U)", "(v: T | undefined)", "({ v }: { v: T })"]);
				const access = shape.includes("undefined") ? `v?.${method}` : chance(0.1) ? `v["${method}"]` : `v.${method}`;
				const text = pick(["return C;", "C;", "use(C);", "const w = C; use(w);", "if (C) use(x);"]).replace("C", () => `${access}(${pick(args)})`);
				const inner = `const pick = () => { x += 1; return s; }; const g = ${shape.replace(/\bT\b/, () => type)} => { ${text} }; use(g, pick);`;
				return { text: `export function NAME(x: number, s: string, u: unknown, o: O, xs: number[]) { ${own} ${inner} }`, about: `classes: ${own} ${inner}` };
			}
			const given = [];
			const library = chance(0.2) ? pick(Object.keys(LIBRARY)) : undefined;
			const [name, fits] = library ? pick(LIBRARY[library]) : ["m", undefined];
			if (fits !== undefined) given.push(fits, fits);
			const open = chance(0.25);
			const decls = [];
			const side = (called, more = "") => decls.push(`interface ${called}${open ? "<G>" : ""}${more} { ${members(name, given, `${called}${open ? "<G>" : ""}`, open)}${chance(0.2) ? ` k${called}: number;` : ""} }`);
			const args = open ? `<${pick(["number", "string", "O"])}>` : "";
			let type;
			let head = "";
			let about;
			if (library) {
				side("A");
				type = pick([`${library} & A${args}`, `A${args} & ${library}`]);
				about = "library";
			} else {
				about = pick(["&", "&", "&", "extends", "extends two", "merged", "parameters", "parameter", "three", "either", "literal"]);
				side("A");
				const first = `A${open ? "<G>" : ""}`;
				if (about === "extends") {
					side("B", ` extends ${first}`);
					type = `B${args}`;
				} else if (about === "extends two") {
					side("B");
					decls.push(`interface C${open ? "<G>" : ""} extends ${first}, B${open ? "<G>" : ""} {}`);
					type = `C${args}`;
				} else if (about === "merged") {
					side("A");
					type = `A${args}`;
				} else if (about === "literal") {
					type = `A${args} & { ${members(name, given, "unknown", false)} }`;
				} else {
					side("B");
					type = `A${args} & B${args}`;
					if (about === "three") {
						side("C");
						type += ` & C${args}`;
					}
					if (about === "either") type = `(${type}) | A${args}`;
					if (about === "parameter") [head, type] = [`<U extends ${type}>`, "U"];
					if (about === "parameters") [head, type] = [`<U extends A${args}, L extends B${args}>`, pick(["U & L", "L & U"])];
				}
			}
			const maybe = chance(0.12);
			const access = `v${maybe ? "?." : ""}${chance(0.1) ? `${maybe ? "" : ""}["${name}"]` : name}`.replace(/^v(\w)/, "v.$1");
			const call = `${access}(${pick(given)})`;
			const text = chance(0.85) ? pick(CALLS).replaceAll("C", () => call) : pick(ALONE).replaceAll("M", () => access).replace("m: f", `${name}: f`);
			const inner = `const g = ${head}(v: ${type}${maybe ? " | undefined" : ""}) => { ${text} }; use(g);`;
			return { text: `export function NAME(x: number, s: string, u: unknown, o: O, xs: number[]) { ${decls.join(" ")} ${inner} }`, about: `${about}: ${decls.join(" ")} ${inner}` };
		});
		return { name: `names ${from + i}`, head: HEAD, uses };
	});
}
