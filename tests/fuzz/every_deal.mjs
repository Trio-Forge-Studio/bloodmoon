// Every way in which checkers can have the files of a small program, and a program that differs made smaller. For `dealt.mjs`.
import { createRequire } from "node:module";
import path from "node:path";
import { edits } from "./shrink.mjs";

/** The lists that have some of `from`, in every order. */
function rows(from) {
	return [[], ...from.flatMap(n => rows(from.filter(m => m !== n)).map(rest => [n, ...rest]))];
}

/**
 * The deals of `count` files, as `--deal` takes them. What a file becomes hangs on all files its checker had, also on those
 * after it, as it lowers none before it has checked all. So each list of files, in each order, is once that of a checker: with
 * two files that is 2 deals, with three 11, and with four 53. That of one core is left out. The first checker has the first files or none.
 */
export function every_deal(count) {
	const all = Array.from({ length: count }, (_, n) => n);
	const out = new Set();
	for (const row of rows(all)) {
		if (row.length * 2 < count || row.length === 0) continue;
		const rest = all.filter(n => !row.includes(n));
		// Of two halves each is the list of a checker, so one deal is enough for both.
		if (row.length > 1 && row[0] > row.at(-1)) rest.reverse();
		const groups = [row, rest].filter(g => g.length > 0).sort((a, b) => a[0] - b[0]);
		const text = groups.map(g => g.join(",")).join("/");
		if (groups.length === 1 && row.every((n, at) => n === at)) continue;
		out.add(groups[0].every((n, at) => n === at) ? text : `/${text}`);
	}
	return [...out];
}

const IMPORT = /^import \{ (.*) \} from "\.\/(\w+)";$/;
/** Leaves out of the imports of `files` what is not used, or not there any more. */
function tidy(files) {
	const texts = new Map(files.map(([f, text]) => [path.parse(f).name, text]));
	return files.map(([f, text]) => {
		const body = text.split("\n").filter(line => !IMPORT.test(line)).join("\n");
		return [f, text.split("\n").map(line => {
			const [, names, from] = line.match(IMPORT) ?? [];
			if (!names) return line;
			const kept = names.split(", ").filter(n => new RegExp(`\\b${n}\\b`).test(body) && new RegExp(`^export .*\\b${n}\\b`, "m").test(texts.get(from) ?? ""));
			return kept.length > 0 ? `import { ${kept.join(", ")} } from "./${from}";` : "";
		}).filter(line => line !== "").join("\n") + "\n"];
	});
}

/** `files` with as much cut out of them as leaves `fails(files)` true, which is asked `most` times at most. */
export async function smaller(oracle, files, fails, most = 400) {
	const ts = createRequire(path.join(oracle, "package.json"))("typescript");
	const seen = new Set();
	let left = most;
	const holds = async candidate => {
		const key = JSON.stringify(candidate);
		if (seen.has(key) || left <= 0) return false;
		seen.add(key);
		left--;
		return fails(candidate);
	};
	for (let found = true; found && left > 0;) {
		found = false;
		for (let at = 0; at < files.length && files.length > 1; at++) {
			const without = tidy(files.toSpliced(at, 1));
			if (!await holds(without)) continue;
			[files, found] = [without, true];
			at--;
		}
		for (let at = 0; at < files.length; at++) {
			const [name] = files[at];
			const cut = async text => {
				const candidate = tidy(files.with(at, [name, text]));
				if (!await holds(candidate)) return false;
				[files, found] = [candidate, true];
				return true;
			};
			// Whole runs of statements go first.
			const statements = () => ts.createSourceFile("x.ts", files[at][1], ts.ScriptTarget.ESNext, true).statements.map(s => s.getFullText());
			for (let size = statements().length >> 1; size > 0; size >>= 1) {
				for (let from = 0; from < statements().length;) if (!await cut(statements().toSpliced(from, size).join(""))) from += size;
			}
			// Then what is in them, from the biggest. After a cut only smaller ones are tried, and all of them again in the next round.
			for (let size = Infinity; size > 0 && left > 0;) {
				const text = files[at][1];
				const next = async () => {
					for (const [from, to, by] of edits(ts, text)) {
						const less = to - from - by.length;
						if (less <= size && await cut(text.slice(0, from) + by + text.slice(to))) return less;
					}
					return 0;
				};
				size = await next();
			}
		}
	}
	return files;
}
