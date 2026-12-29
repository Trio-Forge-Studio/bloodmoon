// Import this before anything loads TypeScript. It changes one thing in the stock compiler, for
// `tests/scripts/refresh.mjs` alone, which compiles many small files as one program.
import fs from "node:fs";
import path from "node:path";
import Module, { createRequire } from "node:module";

const require = createRequire(path.join(import.meta.dirname, "node_modules/roblox-ts/package.json"));

// TypeScript looks for a name like the missing one for the first ten of a program. Here each
// file is a program of its own, so it gets its own ten.
{
	const typescript = require.resolve("typescript");
	const read = Module._extensions[".js"];
	Module._extensions[".js"] = (module, file) => {
		if (file !== typescript) return read(module, file);
		let text = fs.readFileSync(file, "utf8");
		const change = (from, to) => {
			if (text.split(from).length !== 2) throw new Error(`typescript.js has no single \`${from}\``);
			text = text.replace(from, to);
		};
		change("suggestionCount < maximumSuggestionCount", "(getSourceFileOfNode(errorLocation)?.guesses ?? 0) < maximumSuggestionCount");
		change("suggestionCount++;", "if (errorLocation) getSourceFileOfNode(errorLocation).guesses = (getSourceFileOfNode(errorLocation).guesses ?? 0) + 1;");
		module._compile(text, file);
	};
}
