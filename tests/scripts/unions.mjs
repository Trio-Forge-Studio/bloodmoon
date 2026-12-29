// For tests/scripts/edits.mjs and tests/scripts/rebuild.mjs: guards that accept the same.

/** `text` with the members of each union in an order of their own. */
export const settled = text => {
	let at = 0;
	const some = isItem => {
		let out = "";
		for (let depth = 0; at < text.length; ) {
			const c = text[at];
			const string = /^"(?:[^"\\]|\\.)*"/.exec(text.slice(at, at + 1) === '"' ? text.slice(at, at + 4000) : "")?.[0];
			if (string !== undefined) { out += string; at += string.length; continue; }
			if (isItem && depth === 0 && /[,)}]/.test(c)) break;
			if (/[({[]/.test(c)) depth++;
			if (/[)}\]]/.test(c)) depth--;
			const head = c === "t" && !/[\w.]/.test(text[at - 1] ?? " ") && /^t\.(union|literal|intersection|unionList|literalList)\(\{?/.exec(text.slice(at, at + 20))?.[0];
			if (!head) { out += c; at++; continue; }
			at += head.length;
			const items = [];
			for (;;) {
				items.push(some(true).trim());
				if (text[at] !== ",") break;
				at++;
			}
			const end = head.endsWith("{") ? 2 : 1;
			out += head + items.sort().join(", ") + text.slice(at, at + end);
			at += end;
		}
		return out;
	};
	return some(false);
};
