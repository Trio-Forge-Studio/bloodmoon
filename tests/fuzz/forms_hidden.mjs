// What is written behind a `!`, a cast or a `...`, for the lists of `forms.mjs`.
import { ts } from "./oracle.mjs";

const hides = node => ts.isParenthesizedExpression(node) || ts.isNonNullExpression(node) || ts.isAsExpression(node) || ts.isSatisfiesExpression(node) || ts.isTypeAssertionExpression(node);
const isStep = node => (ts.isPrefixUnaryExpression(node) || ts.isPostfixUnaryExpression(node)) && [ts.SyntaxKind.PlusPlusToken, ts.SyntaxKind.MinusMinusToken].includes(node.operator);

function has(text, is) {
	const find = node => is(node) || ts.forEachChild(node, child => find(child) || undefined) === true;
	return find(ts.createSourceFile("a.ts", text, ts.ScriptTarget.ESNext, true));
}
/** Whether `text` writes the variable of a loop behind a `!`, a cast or a `...`. */
export function writesHidden(text) {
	return has(text, loop => {
		if (!ts.isForStatement(loop) || !loop.initializer || !ts.isVariableDeclarationList(loop.initializer)) return false;
		const names = loop.initializer.declarations.map(d => d.name.text);
		const isWrite = id => {
			let hidden = false;
			for (let at = id; ; at = at.parent) {
				const up = at.parent;
				if (isStep(up)) return hidden;
				if (ts.isBinaryExpression(up)) return hidden && up.left === at && up.operatorToken.kind >= ts.SyntaxKind.FirstAssignment && up.operatorToken.kind <= ts.SyntaxKind.LastAssignment;
				if (ts.isForOfStatement(up)) return hidden && up.initializer === at;
				if (ts.isSpreadElement(up) || (hides(up) && !ts.isParenthesizedExpression(up))) hidden = true;
				else if (!ts.isParenthesizedExpression(up) && !ts.isArrayLiteralExpression(up) && !ts.isObjectLiteralExpression(up) && !ts.isPropertyAssignment(up)) return false;
			}
		};
		const find = node => (ts.isIdentifier(node) && names.includes(node.text) && isWrite(node)) || ts.forEachChild(node, child => find(child) || undefined) === true;
		return find(loop.statement);
	});
}
