// Changes that leave a program much as it is, for `forms.mjs --change`: comments between its words,
// an expression in parentheses or with a type, and a name that Luau or roblox-ts has a use for.
import { ts } from "./oracle.mjs";

const NAMES = ["end", "local", "nil", "self", "super", "default_", "exports", "TS", "script", "game", "print", "table", "string", "math", "coroutine", "select", "unpack", "next", "error", "setmetatable", "_container", "_result", "_class", "_1", "$a", "ünï", "constructor", "new_", "__index", "toString", "undefined_", "Promise", "Map", "Array", "object", "result", "continue_", "type", "export_"];
const WRAPS = [e => `(${e})`, e => `(${e})!`, e => `((${e}) as any)`, e => `((${e}) as unknown)`, e => `((${e}) satisfies unknown)`, e => `((${e}) as unknown as never)`, e => `(1, ${e})`, e => `((${e}) as object)`];

/** The nodes of `text` past its first line, which declares what the rest uses. */
function nodesOf(text, ext) {
	const file = ts.createSourceFile(`a${ext}`, text, ts.ScriptTarget.ESNext, true);
	const from = text.indexOf("\n") + 1;
	const all = [];
	const walk = node => {
		if (node.getStart(file) >= from && node.end > node.getStart(file)) all.push(node);
		for (const child of node.getChildren(file)) walk(child);
	};
	walk(file);
	return { all, file };
}
const insert = (text, places) => [...places].sort((a, b) => b[0] - a[0]).reduce((s, [at, what]) => s.slice(0, at) + what + s.slice(at), text);

const isJsxText = node => {
	for (let at = node; at; at = at.parent) {
		if (ts.isJsxText(at)) return true;
		if (ts.isJsxExpression(at)) return false;
	}
	return false;
};
/** Where a comment may stand: before each word, but not inside of a template or of an element. */
const starts = ({ all, file }) => [...new Set(all.filter(n => n.getChildCount(file) === 0 && !isJsxText(n) && !ts.isTemplateMiddleOrTemplateTail(n) && !(n.parent && ts.isJsxClosingElement(n.parent))).map(n => n.getStart(file)))];

const isType = node => {
	for (let at = node; at; at = at.parent) {
		if (ts.isTypeNode(at) || ts.isTypeParameterDeclaration(at) || ts.isInterfaceDeclaration(at) || ts.isTypeAliasDeclaration(at)) return true;
		if (ts.isStatement(at)) return false;
	}
	return false;
};

export const CHANGES = {
	/** A comment before every word. */
	blocks(text, ext) {
		return [insert(text, starts(nodesOf(text, ext)).map((at, i) => [at, `/* ${i} */ `])), "a comment before each word"];
	},
	/** Comments of a line, before some of the words. */
	lines(text, ext, draw) {
		return [insert(text, starts(nodesOf(text, ext)).filter(() => draw() < 0.4).map((at, i) => [at, `// ${i}\n`])), "comments of a line"];
	},
	wraps(text, ext, draw) {
		const { all, file } = nodesOf(text, ext);
		const places = all.filter(n => ts.isExpression(n) && !isType(n) && n.kind !== ts.SyntaxKind.SuperKeyword && !ts.isExpressionWithTypeArguments(n) && !ts.isOmittedExpression(n) && !(ts.isIdentifier(n) && n.parent && (n.parent.name === n || n.parent.propertyName === n || n.parent.label === n)) && !ts.isJsxOpeningLikeElement(n) && !(n.parent && (ts.isJsxOpeningLikeElement(n.parent) || ts.isJsxClosingElement(n.parent) || ts.isImportDeclaration(n.parent) || ts.isExternalModuleReference(n.parent) || ts.isJsxAttribute(n.parent))) && !(n.parent && (ts.isJsxElement(n.parent) || ts.isJsxFragment(n.parent))));
		if (places.length === 0) return undefined;
		const node = places[Math.floor(draw() * places.length)];
		const old = text.slice(node.getStart(file), node.end);
		const made = WRAPS[Math.floor(draw() * WRAPS.length)](old);
		return [text.slice(0, node.getStart(file)) + made + text.slice(node.end), `with ${made.slice(0, 60)}`];
	},
	names(text, ext, draw) {
		const { all, file } = nodesOf(text, ext);
		const own = [...new Set(all.filter(n => ts.isIdentifier(n) && n.parent.name === n && !isType(n)).map(n => n.text))];
		if (own.length === 0) return undefined;
		const old = own[Math.floor(draw() * own.length)];
		const name = NAMES[Math.floor(draw() * NAMES.length)];
		const found = all.filter(n => ts.isIdentifier(n) && n.text === old).map(n => n.getStart(file));
		let made = text;
		for (const at of [...new Set(found)].sort((a, b) => b - a)) made = made.slice(0, at) + name + made.slice(at + old.length);
		return [made, `with ${old} as ${name}`];
	},
};
