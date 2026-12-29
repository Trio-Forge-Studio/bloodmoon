// node tests/reference/roblox-ts/types.mjs FILE.ts...        what TypeScript makes of each file: 6.0.3, with the order of 7.1.2
// node tests/reference/roblox-ts/types.mjs --compare [FILE.ts...]
//
// The first form prints the type of every variable, property access, element access and
// call, and every type error, as `bloodmoon --types FILE.ts` does. The second prints where
// the two differ, for the given files or for every fixture in tests/fixtures/. It runs
// ../../../bloodmoon.exe, or $BLOODMOON: build it first with `blood build bloodmoon.main --dev -o bloodmoon.exe`.
//
// Both sides write types their own way rather than as `typeToString`, so that the order in
// which TypeScript happens to meet types does not count: members of unions are sorted, and
// only the aliases of object types are kept. An error is that of 6.0.3: `tests/reference/typescript/types.mjs --errors` has those of 7.1.2. `same_type.mjs` does it, and must match `packages/compiler/src/check/dump.blood`.
import "../typescript/on-six.mjs";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { typeWriter } from "./same_type.mjs";

const here = import.meta.dirname;
const ts = createRequire(path.join(here, "node_modules/roblox-ts/package.json"))("typescript");
const golden = path.join(here, "../../fixtures");

const args = process.argv.slice(2);
const comparing = args[0] === "--compare";
if (comparing) args.shift();
const fixtures = dir => fs.readdirSync(dir).filter(f => /\.tsx?$/.test(f)).map(f => path.join(dir, f));
const files = args.length > 0 ? args.map(f => path.resolve(f)) : [...fixtures(golden), ...fixtures(path.join(golden, "refused"))];

const config = ts.readConfigFile(path.join(here, "tsconfig.json"), ts.sys.readFile).config;
const { options } = ts.convertCompilerOptionsFromJson(config.compilerOptions, here);
Object.assign(options, { rootDir: undefined, noEmit: true });
if (ts.version.startsWith("6.")) options.ignoreDeprecations = "6.0";
const host = ts.createCompilerHost(options);
host.getCurrentDirectory = () => here;
const program = ts.createProgram(files, options, host);
const checker = program.getTypeChecker();

const sameType = typeWriter(ts, checker);

/** Whether Bloodmoon has a type for `node` to compare with. */
function wanted(node) {
	if (ts.isPropertyAccessExpression(node) || ts.isElementAccessExpression(node) || ts.isCallExpression(node)) return true;
	if (!ts.isIdentifier(node)) return false;
	const up = node.parent;
	if (ts.isPropertyAccessExpression(up) || ts.isQualifiedName(up)) return up.expression === node;
	if (ts.isVariableDeclaration(up) || ts.isParameter(up)) return !up.parent || !ts.isFunctionTypeNode(up.parent) || up.name !== node;
	if (ts.isBindingElement(up)) return up.propertyName !== node;
	if (ts.isShorthandPropertyAssignment(up)) return false;
	return ts.isExpressionNode?.(node) ?? ts.isExpression(node);
}

function report(file) {
	const source = program.getSourceFile(file);
	const lines = [];
	const add = (start, end, text) => {
		const at = source.getLineAndCharacterOfPosition(start);
		lines.push({ start, end, text: `${at.line + 1}:${at.character + 1} ${text}` });
	};
	const visit = node => {
		if (ts.isTypeNode(node) && !ts.isExpressionWithTypeArguments(node)) return;
		if (ts.isInterfaceDeclaration(node) || ts.isTypeAliasDeclaration(node)) return;
		if (ts.isFunctionLike(node) && !node.body && !ts.isArrowFunction(node)) return;
		if (wanted(node)) {
			const text = node.getText(source).replace(/\s+/g, " ");
			add(node.getStart(source), node.end, `${text}: ${sameType(checker.getTypeAtLocation(node))}`);
		}
		ts.forEachChild(node, visit);
	};
	// First: an endless type is an error only where TypeScript meets it first.
	const found = [...program.getSyntacticDiagnostics(source), ...program.getSemanticDiagnostics(source)];
	visit(source);
	for (const d of found) add(d.start, d.start + d.length, `error TS${d.code}`);
	lines.sort((x, y) => x.start - y.start || x.end - y.end);
	return [...new Set(lines.map(l => l.text))];
}

/** What Bloodmoon says of `file`. Lines it cannot parse are left out, one after the other. */
function bloodmoon(file) {
	const exe = process.env.BLOODMOON ?? path.join(here, "../../../bloodmoon.exe");
	const lines = fs.readFileSync(file, "utf8").split("\n");
	const skipped = [];
	const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bloodmoon-types-"));
	try {
		for (;;) {
			const copy = path.join(dir, path.basename(file));
			fs.writeFileSync(copy, lines.join("\n"));
			const run = spawnSync(exe, ["--project", here, "--types", copy], { encoding: "utf8", maxBuffer: 1 << 28 });
			if (run.status === 0) return { text: run.stdout.split("\n").filter(l => l !== ""), skipped };
			const said = (run.stderr || String(run.error ?? `exit ${run.status}`)).trim();
			const at = /\.tsx?:(\d+):(\d+: .*)/.exec(said);
			if (!at || skipped.length > 50 || lines[at[1] - 1] === "") return { error: said };
			skipped.push(`${at[1]}:${at[2]}`);
			lines[at[1] - 1] = "";
		}
	} finally {
		fs.rmSync(dir, { recursive: true });
	}
}

let differing = 0;
for (const file of files) {
	let theirs = report(file);
	if (!comparing) {
		if (files.length > 1) console.log(`# ${path.relative(process.cwd(), file)}`);
		console.log(theirs.join("\n"));
		continue;
	}
	const name = path.relative(process.cwd(), file);
	const { text: ours, skipped, error } = bloodmoon(file);
	if (error) {
		console.log(`# ${name}\n  ${error}`);
		differing += 1;
		continue;
	}
	for (const why of skipped) console.log(`# ${name}: line skipped: ${why}`);
	const bad = new Set(skipped.map(w => w.split(":")[0]));
	theirs = theirs.filter(l => !bad.has(l.split(":")[0]));
	// The two may point at different parts of the line that is wrong.
	const loosely = l => l.replace(/^(\d+):\d+ error /, "$1:0 error ");
	const has = (list, l) => list.some(x => loosely(x) === loosely(l));
	const extra = ours.filter(l => !has(theirs, l) && !/^\S+ refused: /.test(l));
	const missing = theirs.filter(l => !has(ours, l));
	if (extra.length + missing.length === 0) continue;
	differing += extra.length + missing.length;
	console.log(`# ${name}`);
	const all = [...missing.map(l => ["TypeScript", l]), ...extra.map(l => ["Bloodmoon ", l])];
	const place = l => l.split(" ")[0].split(":").map(Number);
	all.sort(([, x], [, y]) => place(x)[0] - place(y)[0] || place(x)[1] - place(y)[1]);
	for (const [who, line] of all) console.log(`  ${who} ${line}`);
}
if (comparing) console.log(differing === 0 ? "no difference" : `${differing} lines differ`);
