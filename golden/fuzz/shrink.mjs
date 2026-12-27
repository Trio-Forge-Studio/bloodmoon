// Makes a program smaller while roblox-ts and Bloodmoon still disagree about it the same way.

const SIMPLE = ["x", "1", "undefined", "\"a\"", "true", "fn()", "mn()", "fs()", "fo()", "mo()", "[]"];

/** The name to read `text` under: elements need another. */
const called = text => (/\/>|<\//.test(text) ? "x.tsx" : "x.ts");

/** Edits `[from, to, text]` that each make the program simpler, the biggest cut first. */
export function edits(ts, text) {
	const file = ts.createSourceFile(called(text), text, ts.ScriptTarget.ESNext, true);
	const out = [];
	const put = (node, by) => out.push([node.getStart(file), node.end, by]);
	/** Cuts a list's item with a comma beside it. */
	const cut = (items, i) => {
		if (i + 1 < items.length) out.push([items[i].getStart(file), items[i + 1].getStart(file), ""]);
		else out.push([i > 0 ? items[i - 1].end : items[i].getStart(file), items[i].end, ""]);
	};
	const visit = node => {
		if (ts.isStatement(node)) {
			put(node, "");
			// A statement for one of its parts.
			const parts = c => {
				if (ts.isBlock(c)) put(node, c.statements.map(s => s.getText(file)).join("\n"));
				else if (ts.isStatement(c)) put(node, c.getText(file));
				else if (ts.isCaseBlock(c) || ts.isCaseOrDefaultClause(c)) c.forEachChild(parts);
				else if (ts.isExpressionNode(c)) put(node, `use(${c.getText(file)});`);
			};
			node.forEachChild(parts);
		}
		if (ts.isCaseOrDefaultClause(node)) put(node, "");
		const isName = node.parent && (node.parent.name === node || node.parent.propertyName === node);
		if (ts.isExpressionNode(node) && !isName) {
			const find = (c, deep) => c.forEachChild(x => {
				if (ts.isExpressionNode(x)) put(node, x.getText(file));
				if (deep > 0) find(x, deep - 1);
			});
			find(node, 2);
			for (const s of SIMPLE) put(node, s);
		}
		for (const items of [node.arguments, node.elements, node.properties, node.parameters, node.members, node.declarations, node.declarationList?.declarations]) {
			if (items) items.forEach((_, i) => cut(items, i));
		}
		if (node.type && node.name) out.push([node.name.end, node.type.end, ""]);
		if (node.initializer && node.name && !ts.isPropertyAssignment(node)) out.push([(node.type ?? node.name).end, node.end, ""]);
		for (const m of [...(node.modifiers ?? []), ...(node.asteriskToken ? [node.asteriskToken] : [])]) out.push([m.getStart(file), m.end, ""]);
		for (const h of node.heritageClauses ?? []) out.push([h.getStart(file), h.end, ""]);
		node.forEachChild(visit);
	};
	visit(file);
	for (const m of text.matchAll(/\/\*[^]*?\*\/|\/\/.*\n/g)) out.push([m.index, m.index + m[0].length, m[0].startsWith("//") ? "\n" : ""]);
	return out.filter(([from, to, by]) => by.length < to - from).sort((x, y) => (y[1] - y[0] - y[2].length) - (x[1] - x[0] - x[2].length));
}

/** `fails(texts)` says which of several programs still show the problem. */
export function shrink(ts, text, fails, until) {
	const width = 40;
	const all = ts.createSourceFile(called(text), text, ts.ScriptTarget.ESNext, true).statements.map(s => s.getFullText());
	// Whole runs of statements go first.
	for (let size = all.length >> 1; size > 0; size >>= 1) {
		for (let i = 0; i < all.length;) {
			const rest = all.toSpliced(i, size);
			if (rest.length > 0 && fails([rest.join("")])[0]) all.splice(0, all.length, ...rest);
			else i += size;
		}
	}
	text = all.join("");
	// Cuts bigger than the last that worked are left for a second pass.
	let most = Infinity;
	for (;;) {
		const size = ([from, to, by]) => to - from - by.length;
		const tried = new Map(edits(ts, text).filter(x => size(x) <= most).map(x => [text.slice(0, x[0]) + x[2] + text.slice(x[1]), size(x)]));
		const cuts = [...tried.keys()];
		let found = false;
		for (let i = 0; i < cuts.length && !found && Date.now() < until; i += width) {
			const group = cuts.slice(i, i + width);
			const at = fails(group).indexOf(true);
			if (at < 0) continue;
			text = group[at];
			most = tried.get(text);
			found = true;
		}
		if (found) continue;
		if (most === Infinity || Date.now() >= until) return text.replace(/\n\s*\n+/g, "\n");
		most = Infinity;
	}
}
