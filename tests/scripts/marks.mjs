// node tests/scripts/marks.mjs          writes `packages/compiler/src/lower/member_marks.blood` from the lines `// luau: …` of our types
// node tests/scripts/marks.mjs --check  only whether that file is up to date
// The line above a member says what its use becomes; `packages/types/language/lists.d.ts` says how it reads.
// Run `node tests/reference/roblox-ts/setup.mjs` once before: its TypeScript reads the declarations.
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const root = path.join(import.meta.dirname, "../..");
const ts = createRequire(path.join(root, "tests/reference/roblox-ts/node_modules/roblox-ts/package.json"))("typescript");
const files = ["packages/types/language/lists.d.ts", "packages/types/language/texts.d.ts", "packages/types/language/maps.d.ts", "packages/types/language/objects.d.ts"];
const target = path.join(root, "packages/compiler/src/lower/member_marks.blood");

const HOW = ["call", "runtime", "write"];
const DOES = ["reads", "changes", "calls", "stops"];
const GIVES = ["new", "same", "lazy", "opens"];

/** By interface, then by member: `how NAME`. */
const marks = new Map();
const wrong = [];
for (const file of files) {
	const text = fs.readFileSync(path.join(root, file), "utf8").replaceAll("\r\n", "\n");
	const source = ts.createSourceFile(file, text, ts.ScriptTarget.ESNext, true);
	for (const owner of source.statements.filter(ts.isInterfaceDeclaration)) {
		for (const member of owner.members) {
			// `new` is `write newArray`, which `lower/construct.blood` knows by itself.
			if (ts.isIndexSignatureDeclaration(member) || ts.isConstructSignatureDeclaration(member)) continue;
			const name = member.name.getText();
			if (name.startsWith("_nominal_")) continue;
			const at = `${file}:${source.getLineAndCharacterOfPosition(member.getStart()).line + 1}`;
			const lines = (ts.getLeadingCommentRanges(text, member.pos) ?? []).map(r => text.slice(r.pos, r.end)).filter(c => c.startsWith("// luau:"));
			if (lines.length !== 1) {
				wrong.push(`${at}: \`${name}\` needs one line \`// luau: …\` above it`);
				continue;
			}
			const [how, as, does = "", ...gives] = lines[0].slice("// luau:".length).trim().split(/ +/);
			if (!HOW.includes(how) || !as || !does.split("+").every(word => DOES.includes(word)) || !gives.every(word => GIVES.includes(word))) {
				wrong.push(`${at}: \`${lines[0]}\` is not \`call|runtime|write NAME reads|changes|calls|stops [new|same|lazy] [opens]\``);
				continue;
			}
			const of = marks.get(owner.name.text) ?? new Map();
			marks.set(owner.name.text, of);
			const mark = `${how} ${as}`;
			// The compiler goes by the name of a member, so its signatures can't differ in this.
			if (of.has(name) && of.get(name) !== mark) wrong.push(`${at}: \`${name}\` is \`${mark}\` here and \`${of.get(name)}\` above`);
			of.set(name, mark);
		}
	}
}
if (wrong.length > 0) {
	console.error(wrong.join("\n"));
	process.exit(1);
}

const arm = (name, mark) => `            "${name}" => "${mark}"\n`;
const owners = [...marks].map(([owner, of]) => `        "${owner}" => match name {\n${[...of].map(([name, mark]) => arm(name, mark)).join("")}            _ => ""\n        }\n`);
const runtime = [...new Set([...marks.values()].flatMap(of => [...of.values()]).filter(mark => mark.startsWith("runtime ")).map(mark => mark.slice("runtime ".length)))].sort();
const made = `namespace lower

// Written by \`node tests/scripts/marks.mjs\` from the lines \`// luau: …\` of \`packages/types/language/\`. Do not edit: a check holds
// it to them.

/// The mark of the member \`name\` of the interface \`owner\` of our types, as \`how NAME\`, or "" when they declare no such member.
pub fn mark_of(owner: str, name: str) -> str {
    match owner {
${owners.join("")}        _ => ""
    }
}

/// The function of the runtime library that \`mark\` names, or "".
pub fn runtime_of(mark: str) -> str {
    match mark {
${runtime.map(name => `        "runtime ${name}" => "${name}"\n`).join("")}        _ => ""
    }
}
`;
const old = fs.existsSync(target) ? fs.readFileSync(target, "utf8").replaceAll("\r\n", "\n") : "";
if (process.argv.includes("--check")) {
	if (old !== made) {
		console.error("packages/compiler/src/lower/member_marks.blood is not what the marks say: run `node tests/scripts/marks.mjs`");
		process.exit(1);
	}
} else if (old !== made) {
	fs.writeFileSync(target, made);
}
