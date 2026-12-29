// node tests/reference/roblox-ts/tree.mjs FILE.ts...         TypeScript's tree of a file, a node a line
// node tests/reference/roblox-ts/tree.mjs --compare [FILE.ts...]
//
// The second form prints where the tree of `bloodmoon --tree` differs, for the given files or
// for the declaration files of @rbxts/types and @rbxts/compiler-types. It runs
// ../../../bloodmoon.exe, or $BLOODMOON: build it first with `blood build bloodmoon.main -o bloodmoon.exe`.
//
// A line is what a node is, then where it starts and ends, in bytes. The names are those of
// `packages/syntax/src/dump.blood`. Nodes that only one side has, such as TypeScript's `HeritageClause`,
// are left out. TypeScript is 6.0.3 here (`tests/reference/typescript/stock.cjs`).
import "../typescript/on-six.mjs";
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";

const here = import.meta.dirname;
const ts = createRequire(path.join(here, "node_modules/roblox-ts/package.json"))("typescript");
const K = ts.SyntaxKind;

const args = process.argv.slice(2);
const comparing = args[0] === "--compare";
if (comparing) args.shift();
const libraries = ["types", "compiler-types"].flatMap(name => {
	const root = path.join(here, "node_modules/@rbxts", name);
	return fs.readdirSync(root, { recursive: true }).filter(f => f.endsWith(".d.ts")).map(f => path.join(root, f));
});
const files = args.length > 0 ? args : libraries;

/** Kinds that carry nothing but their place. */
const PLAIN = {
	Identifier: "Identifier", ThisKeyword: "This", NumericLiteral: "Number", StringLiteral: "String",
	NoSubstitutionTemplateLiteral: "TemplateText", TemplateExpression: "Template",
	TaggedTemplateExpression: "TaggedTemplate", TrueKeyword: "True",
	FalseKeyword: "False", NullKeyword: "Null", ArrayLiteralExpression: "Array", ObjectLiteralExpression: "Object",
	PropertyAssignment: "Property", ShorthandPropertyAssignment: "Shorthand",
	SpreadElement: "Spread", SpreadAssignment: "Spread", ComputedPropertyName: "Computed",
	PropertyAccessExpression: "Member", QualifiedName: "Member", ElementAccessExpression: "Index",
	CallExpression: "Call", NewExpression: "New", FunctionDeclaration: "Function", FunctionExpression: "Function",
	ArrowFunction: "Function", Parameter: "Parameter", TypeOfExpression: "Unary", VoidExpression: "Unary",
	AwaitExpression: "Unary", YieldExpression: "Yield",
	DeleteExpression: "Unary", PostfixUnaryExpression: "Step", BinaryExpression: "Binary",
	ConditionalExpression: "Conditional", ParenthesizedExpression: "Parentheses", AsExpression: "As",
	SatisfiesExpression: "Satisfies", NonNullExpression: "NonNull", ObjectBindingPattern: "ObjectPattern",
	ArrayBindingPattern: "ArrayPattern", BindingElement: "BindingElement", VariableStatement: "Variables",
	VariableDeclaration: "Variable", ExpressionStatement: "Expression", IfStatement: "If", WhileStatement: "While",
	DoStatement: "Do", ForStatement: "For", ForOfStatement: "ForOf", ReturnStatement: "Return", ThrowStatement: "Throw",
	TryStatement: "Try", BreakStatement: "Break", ContinueStatement: "Continue", Block: "Block", ModuleBlock: "Block",
	SwitchStatement: "Switch", CaseClause: "Case", DefaultClause: "Case", InterfaceDeclaration: "Interface",
	TypeAliasDeclaration: "Alias", EnumDeclaration: "Enum", EnumMember: "EnumMember", ImportEqualsDeclaration: "ImportAlias",
	NamespaceExportDeclaration: "ExportAs", EmptyStatement: "Empty", TypeParameter: "TypeParameter",
	ArrayType: "ArrayType", TupleType: "TupleType", UnionType: "Union", IntersectionType: "Intersection",
	FunctionType: "FunctionType", TypeLiteral: "ObjectType", LiteralType: "LiteralType", TypeQuery: "Typeof",
	ThisType: "ThisType", IndexedAccessType: "IndexedAccess", ConditionalType: "ConditionalType", InferType: "Infer",
	ClassDeclaration: "Class", ClassExpression: "Class", ClassStaticBlockDeclaration: "StaticBlock", SuperKeyword: "Super",
	TemplateLiteralType: "TemplateType", ParenthesizedType: "ParenthesizedType", CallSignature: "CallSignature",
	ConstructSignature: "ConstructSignature", IndexSignature: "IndexSignature",
};
// Some kinds have two names in TypeScript, and only one of them is a key of the enum.
const plain = new Map(Object.entries(PLAIN).map(([name, ours]) => [K[name], ours]));
const KEYWORDS = new Set([
	K.AnyKeyword, K.UnknownKeyword, K.NeverKeyword, K.UndefinedKeyword, K.VoidKeyword, K.StringKeyword, K.NumberKeyword,
	K.BooleanKeyword, K.ObjectKeyword, K.SymbolKeyword, K.BigIntKeyword, K.IntrinsicKeyword,
]);
/** Parts of a node that TypeScript gives a node and Bloodmoon does not. */
const HOLLOW = new Set([
	K.SourceFile, K.HeritageClause, K.TemplateSpan, K.TemplateLiteralTypeSpan, K.TemplateHead, K.TemplateMiddle,
	K.TemplateTail, K.CaseBlock, K.VariableDeclarationList, K.OmittedExpression, K.Decorator,
	K.CatchClause,
]);

function tree(file) {
	const text = fs.readFileSync(file, "utf8");
	const source = ts.createSourceFile(file, text, ts.ScriptTarget.ESNext, true);
	if (source.parseDiagnostics.length > 0) return [`error: ${ts.flattenDiagnosticMessageText(source.parseDiagnostics[0].messageText, " ")}`];
	// Offsets in bytes, which differ after the first character outside ASCII.
	let bytes = i => i;
	if (/[^\0-\x7f]/.test(text)) {
		const at = new Uint32Array(text.length + 1);
		for (let i = 0; i < text.length; i++) {
			const c = text.charCodeAt(i);
			at[i + 1] = at[i] + (c < 0x80 ? 1 : c < 0x800 ? 2 : c >= 0xd800 && c < 0xe000 ? 2 : 3);
		}
		bytes = i => at[i];
	}
	const lines = [];
	const name = n => (ts.isQualifiedName(n) || ts.isPropertyAccessExpression(n) ? (n.right ?? n.name).text : n.text);
	const visit = node => {
		const kind = node.kind;
		const add = what => void lines.push(`${what} ${bytes(node.getStart(source))} ${bytes(node.end)}`);
		const inClass = ts.isClassLike(node.parent ?? node) && ts.isClassElement(node);
		const mods = [
			[K.PrivateKeyword, "private "], [K.ProtectedKeyword, "protected "], [K.StaticKeyword, "static "],
			[K.AbstractKeyword, "abstract "], [K.OverrideKeyword, "override "], [K.ReadonlyKeyword, "readonly "],
			[K.DeclareKeyword, "declare "], [K.AccessorKeyword, "accessor "],
		].filter(([k]) => inClass && node.modifiers?.some(m => m.kind === k)).map(([, word]) => word).join("");
		const mark = node.questionToken ? "?" : "";
		const all = () => ts.forEachChild(node, visit);
		const named = (n, args) => {
			add(`TypeName(${name(n)})`);
			if (!ts.isIdentifier(n)) visit(n.left ?? n.expression);
			args?.forEach(visit);
		};
		if (HOLLOW.has(kind)) {
			if (kind === K.VariableDeclarationList && !ts.isVariableStatement(node.parent)) add("Variables");
			return all();
		}
		if (KEYWORDS.has(kind)) return add(`TypeName(${node.getText(source)})`);
		switch (kind) {
			case K.TypeReference: return named(node.typeName, node.typeArguments);
			case K.ExpressionWithTypeArguments:
				if (!ts.isHeritageClause(node.parent)) { add("Applied"); return all(); }
				if (node.parent.token === K.ExtendsKeyword && ts.isClassLike(node.parent.parent)) { add("Extends"); return all(); }
				return named(node.expression, node.typeArguments);
			case K.PropertyAccessExpression: add("Member"); return visit(node.expression);
			case K.PropertyDeclaration: add(`ClassField(${mods}${mark})`); return all();
			case K.MethodDeclaration: add(inClass ? `ClassMethod(${mods}${mark})` : "Method"); return all();
			case K.Constructor: add(`Constructor(${mods})`); return all();
			case K.GetAccessor: add(inClass ? `ClassGetter(${mods})` : "Getter"); return all();
			case K.SetAccessor: add(inClass ? `ClassSetter(${mods})` : "Setter"); return all();
			case K.QualifiedName: add("Member"); return visit(node.left);
			case K.PrefixUnaryExpression: add(node.operator === K.PlusPlusToken || node.operator === K.MinusMinusToken ? "Step" : "Unary"); return all();
			case K.ConstructorType: add(node.modifiers ? "AbstractConstructorType" : "ConstructorType"); return visitAll(node.typeParameters, node.parameters, node.type);
			case K.ModuleDeclaration: {
				if (node.flags & ts.NodeFlags.GlobalAugmentation) { add("Global"); return visit(node.body); }
				add("Namespace");
				visit(node.name);
				if (node.body) return visit(node.body);
				const at = bytes(node.name.end);
				return void lines.push(`Block ${at} ${at}`);
			}
			case K.ExportAssignment: add(node.isExportEquals ? "ExportEquals" : "ExportDefault"); return visit(node.expression);
			case K.ExportDeclaration: return add(node.moduleSpecifier || node.exportClause?.elements?.length !== 0 ? "Export" : "Empty");
			case K.TypeOperator: add({ [K.KeyOfKeyword]: "Keyof", [K.ReadonlyKeyword]: "Readonly", [K.UniqueKeyword]: "Unique" }[node.operator]); return visit(node.type);
			case K.NamedTupleMember: {
				// `...name` may be followed by another rest or optional type in error only.
				add(`Element(${node.name.text}${node.questionToken ? "?" : ""}${node.dotDotDotToken ? "..." : ""})`);
				return visit(node.type);
			}
			case K.RestType: add("Element(...)"); return visit(node.type);
			case K.OptionalType: add("Element(?)"); return visit(node.type);
			case K.MappedType: {
				const sign = t => (!t ? "" : t.kind === K.MinusToken ? "-" : "+");
				add(`Mapped(${sign(node.readonlyToken)},${sign(node.questionToken)})`);
				return visitAll([node.typeParameter], node.nameType, node.type);
			}
			case K.ImportType: {
				const names = [];
				for (let n = node.qualifier; n; n = n.left) names.unshift(n.right ?? n);
				add("ImportType");
				visit(node.argument.literal);
				names.forEach(visit);
				return node.typeArguments?.forEach(visit);
			}
			case K.TypePredicate: {
				const who = node.parameterName.text ?? "this";
				add(`${node.assertsModifier ? "Asserts" : "Predicate"}(${who})`);
				return node.type && visit(node.type);
			}
			case K.PropertySignature: {
				const readonly = node.modifiers?.some(m => m.kind === K.ReadonlyKeyword);
				add(`Field(${readonly ? "readonly" : ""}${node.questionToken ? "?" : ""})`);
				return visitAll(node.name, node.type);
			}
			case K.MethodSignature: add(`MethodSignature(${node.questionToken ? "?" : ""})`); return visitAll(node.name, node.typeParameters, node.parameters, node.type);
			// Its parameter is only a name for the key's type.
			case K.IndexSignature: add("IndexSignature"); return visitAll(node.parameters[0].type, node.type);
		}
		// Operators, modifiers and other tokens.
		if (kind < K.FirstNode && !plain.has(kind)) return;
		add(plain.get(kind) ?? K[kind]);
		all();
	};
	const visitAll = (...parts) => {
		for (const p of parts.flat()) if (p) visit(p);
	};
	visit(source);
	return lines;
}

let differing = 0;
let total = 0;
for (const file of files) {
	const theirs = tree(file);
	if (!comparing) {
		console.log(theirs.join("\n"));
		continue;
	}
	const run = spawnSync(process.env.BLOODMOON ?? path.join(here, "../../../bloodmoon.exe"), ["--tree", file], { encoding: "utf8", maxBuffer: 1 << 30 });
	const ours = run.status === 0 ? run.stdout.split("\n").slice(0, -1) : [`error: ${(run.stderr || String(run.error)).trim()}`];
	total += theirs.length;
	const at = theirs.findIndex((l, i) => l !== ours[i]);
	if (at === -1 && ours.length === theirs.length) continue;
	differing += 1;
	const place = Number((theirs[at] ?? "").split(" ").at(-2)) || 0;
	const line = fs.readFileSync(file).subarray(0, place).toString().split("\n").length;
	console.log(`${path.relative(process.cwd(), file)}:${line}\n  TypeScript ${theirs[at] ?? "ends"}\n  Bloodmoon  ${ours[at] ?? "ends"}`);
}
if (comparing) {
	console.log(differing === 0 ? `the same ${total} nodes in ${files.length} files` : `${differing} of ${files.length} files differ`);
	process.exitCode = differing === 0 ? 0 : 1;
}
