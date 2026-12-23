// node oracle/types.mjs FILE.ts...        what TypeScript 5.9.3 makes of each file
// node oracle/types.mjs --compare [FILE.ts...]
//
// The first form prints the type of every variable, property access, element access and
// call, and every type error, as `bloodmoon --types FILE.ts` does. The second prints where
// the two differ, for the given files or for every fixture in golden/. With --real after
// --compare, Bloodmoon reads the real declarations of the packages too. It runs
// ../bloodmoon.exe, or $BLOODMOON: build it first with `blood build --dev -o bloodmoon.exe`.
//
// Both sides write types their own way rather than as `typeToString`, so that the order in
// which TypeScript happens to meet types does not count: members of unions are sorted, and
// only the aliases of object types are kept. `sameType` below must match `check/dump.blood`.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";

const here = import.meta.dirname;
const ts = createRequire(path.join(here, "node_modules/roblox-ts/package.json"))("typescript");
const golden = path.join(here, "../golden");

const args = process.argv.slice(2);
const comparing = args[0] === "--compare";
if (comparing) args.shift();
const real = args[0] === "--real";
if (real) args.shift();
const fixtures = dir => fs.readdirSync(dir).filter(f => /\.tsx?$/.test(f)).map(f => path.join(dir, f));
const files = args.length > 0 ? args.map(f => path.resolve(f)) : [...fixtures(golden), ...fixtures(path.join(golden, "refused"))];

const config = ts.readConfigFile(path.join(here, "tsconfig.json"), ts.sys.readFile).config;
const { options } = ts.convertCompilerOptionsFromJson(config.compilerOptions, here);
Object.assign(options, { rootDir: undefined, noEmit: true });
const host = ts.createCompilerHost(options);
host.getCurrentDirectory = () => here;
const program = ts.createProgram(files, options, host);
const checker = program.getTypeChecker();

/** A type, written so that two equal types are always written the same. */
function sameType(type, depth = 0) {
	const flags = type.flags;
	if (depth > 4) return "…";
	if (type.isUnion()) {
		const parts = type.types.map(t => {
			const text = sameType(t, depth);
			return text.includes("=>") && !text.startsWith("{") ? `(${text})` : text;
		});
		if (parts.includes("true") && parts.includes("false")) parts.push("boolean");
		return [...new Set(parts)].filter(p => !parts.includes("boolean") || (p !== "true" && p !== "false")).sort().join(" | ");
	}
	if (type.isIntersection()) return type.types.map(t => sameType(t, depth)).sort().join(" & ");
	if (type.isStringLiteral()) return JSON.stringify(type.value);
	if (flags & ts.TypeFlags.Conditional) return "a conditional type";
	if (flags & ts.TypeFlags.EnumLiteral) return checker.typeToString(type);
	if (flags & ts.TypeFlags.Object) {
		const list = types => `<${types.map(t => sameType(t, depth + 1)).join(", ")}>`;
		// The alias of a type written with braces is its name; any other is only short for its type.
		const alias = type.aliasSymbol;
		if (alias?.declarations.some(d => ts.isTypeAliasDeclaration(d) && ts.isTypeLiteralNode(d.type) && d.type.members.length > 0)) return alias.name + (type.aliasTypeArguments ? list(type.aliasTypeArguments) : "");
		if (checker.isTupleType(type)) {
			const kinds = type.target.elementFlags;
			const items = checker.getTypeArguments(type).map((t, i) => {
				const text = sameType(t, depth + 1);
				if (kinds[i] & ts.ElementFlags.Rest) return `...${text}[]`;
				if (kinds[i] & ts.ElementFlags.Variadic) return `...${text}`;
				return kinds[i] & ts.ElementFlags.Optional ? `${slot(t, t, true, depth).slice(3)}?` : text;
			});
			return `${type.target.readonly ? "readonly " : ""}[${items.join(", ")}]`;
		}
		if (type.objectFlags & ts.ObjectFlags.Reference) {
			const own = checker.getTypeArguments(type).slice(0, type.target.typeParameters?.length ?? 0);
			return type.symbol.name + (own.length > 0 ? list(own) : "");
		}
		if (type.isClassOrInterface()) return type.symbol.name;
		if (type.symbol && type.symbol.flags & (ts.SymbolFlags.Class | ts.SymbolFlags.Enum | ts.SymbolFlags.ValueModule)) {
			return `typeof ${type.symbol.name}`;
		}
		const calls = type.getCallSignatures();
		const props = type.getProperties();
		const makes = type.getConstructSignatures();
		const indexes = checker.getIndexInfosOfType(type);
		if (calls.length === 1 && props.length + makes.length + indexes.length === 0) return signature(calls[0], " => ", depth);
		const out = [];
		for (const s of calls) out.push(signature(s, ": ", depth));
		for (const s of makes) out.push(`new ${signature(s, ": ", depth)}`);
		for (const i of indexes) out.push(`[${sameType(i.keyType, depth + 1)}]: ${sameType(i.type, depth + 1)}`);
		for (const p of props) out.push(`${p.name.replace(/^__@(.*)@\d+$/, "@@$1")}${slot(p, checker.getTypeOfSymbol(p), !!(p.flags & ts.SymbolFlags.Optional), depth)}`);
		return out.length > 0 ? `{ ${out.sort().join("; ")} }` : "{}";
	}
	return checker.typeToString(type);
}

/** `: type`, leaving out the `undefined` that `?` adds. */
function slot(_, type, optional, depth) {
	if (!optional) return `: ${sameType(type, depth + 1)}`;
	const bare = type.isUnion() ? checker.getUnionType?.(type.types.filter(t => !(t.flags & ts.TypeFlags.Undefined))) : type;
	const text = bare ? sameType(bare, depth + 1) : sameType(type, depth + 1).split(" | ").filter(t => t !== "undefined").join(" | ");
	return `?: ${text}`;
}

function signature(s, arrow, depth) {
	const params = s.getParameters().map(p => {
		const decl = p.valueDeclaration;
		const param = decl && ts.isParameter(decl) ? decl : undefined;
		const name = param && !ts.isIdentifier(param.name) ? "param" : p.name;
		const optional = param !== undefined && checker.isOptionalParameter(param);
		return `${param?.dotDotDotToken ? "..." : ""}${name}${slot(p, checker.getTypeOfSymbol(p), optional, depth)}`;
	});
	const guard = checker.getTypePredicateOfSignature(s);
	let ret = sameType(s.getReturnType(), depth + 1);
	if (guard) {
		const asserts = guard.kind === ts.TypePredicateKind.AssertsIdentifier || guard.kind === ts.TypePredicateKind.AssertsThis;
		ret = `${asserts ? "asserts " : ""}${guard.parameterName ?? "this"}${guard.type ? ` is ${sameType(guard.type, depth + 1)}` : ""}`;
	}
	return `(${params.join(", ")})${arrow}${ret}`;
}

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
	const exe = process.env.BLOODMOON ?? path.join(here, "../bloodmoon.exe");
	const lines = fs.readFileSync(file, "utf8").split("\n");
	const skipped = [];
	const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bloodmoon-types-"));
	try {
		for (;;) {
			const copy = path.join(dir, path.basename(file));
			fs.writeFileSync(copy, lines.join("\n"));
			const run = spawnSync(exe, [...(real ? ["--project", here] : []), "--types", copy], { encoding: "utf8", maxBuffer: 1 << 28 });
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
