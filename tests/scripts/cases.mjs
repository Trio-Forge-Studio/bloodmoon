// One small module for each `it(...)` of roblox-ts's tests, so that a feature they all need, or
// one that a whole file lacks, does not hide the rest. Used by `conformance.mjs`.
import { createRequire } from "node:module";

/// What the tests use of TestEZ, whose own declarations are global.
const TESTEZ = `interface Expectation {
	readonly to: Expectation;
	readonly be: Expectation;
	readonly never: Expectation;
	a: (typeName: string) => Expectation;
	ok: () => Expectation;
	equal: (otherValue: unknown) => Expectation;
	near: (otherValue: number, limit?: number) => Expectation;
	throw: (search?: string) => Expectation;
}
declare function expect<T>(value: T): Expectation;
`;

/// The cases of one test file: `{ line, text }`, `line` being where its `it` is. What
/// surrounds the `it` comes along, and each `describe` becomes a block.
export const casesOf = (text, file, compiler) => {
	const ts = createRequire(compiler)("typescript");
	const tree = ts.createSourceFile(file, text, ts.ScriptTarget.ESNext, true);
	const call = s => {
		if (!ts.isExpressionStatement(s) || !ts.isCallExpression(s.expression)) return;
		const { expression, arguments: [, body] } = s.expression;
		if (!ts.isIdentifier(expression) || !body?.body || !ts.isBlock(body.body)) return;
		return { is: expression.text, block: body.body };
	};
	const full = list => list.map(s => s.getFullText(tree)).join("");
	const cases = [];
	const visit = (statements, open, depth) => {
		const kinds = statements.map(call);
		const shared = full(statements.filter((_, i) => !["it", "describe"].includes(kinds[i]?.is)));
		statements.forEach((s, i) => {
			const c = kinds[i];
			if (!c || !["it", "describe"].includes(c.is)) return;
			const inner = [...c.block.statements];
			const before = `${open}${shared}\n{`;
			if (c.is === "describe" && inner.some(s => call(s)?.is === "it")) return visit(inner, before, depth + 1);
			const line = tree.getLineAndCharacterOfPosition(s.getStart(tree)).line + 1;
			cases.push({ line, text: `${before}${full(inner)}\n}${"}".repeat(depth)}\n` });
		});
	};
	const main = tree.statements.find(s => ts.isExportAssignment(s) && s.isExportEquals && s.expression.body);
	if (!main) return cases;
	const head = `${full(tree.statements.filter(s => s !== main))}\n${TESTEZ}export function test() {`;
	visit([...main.expression.body.statements], head, 1);
	return cases;
};
