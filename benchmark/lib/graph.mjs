// The import graph of a project's source, to pick the files the edit scenarios change.
import fs from "node:fs";
import path from "node:path";
import { sourceFiles } from "./assemble.mjs";

const IMPORT = /(?:import|export)\s[^"';]*?from\s*"([^"]+)"|import\s*"([^"]+)"/g;

function resolve(fromFile, spec, files) {
	if (!spec.startsWith(".")) return undefined;
	const base = path.posix.normalize(path.posix.join(path.posix.dirname(fromFile), spec));
	for (const candidate of [`${base}.ts`, `${base}.tsx`, `${base}/index.ts`, `${base}/index.tsx`]) {
		if (files.has(candidate)) return candidate;
	}
	return undefined;
}

/** `{ files, imports: Map<file, Set<file>>, importers: Map<file, Set<file>> }` of `dir/src`. */
export function importGraph(dir) {
	const list = sourceFiles(dir);
	const files = new Set(list);
	const imports = new Map(list.map(f => [f, new Set()]));
	const importers = new Map(list.map(f => [f, new Set()]));
	for (const file of list) {
		const text = fs.readFileSync(path.join(dir, "src", file), "utf8");
		for (const match of text.matchAll(IMPORT)) {
			const target = resolve(file, match[1] ?? match[2], files);
			if (target && target !== file) {
				imports.get(file).add(target);
				importers.get(target).add(file);
			}
		}
	}
	return { files: list, imports, importers };
}

/** All files that import `file`, directly or not. */
export function dependents(graph, file) {
	const seen = new Set();
	const stack = [file];
	while (stack.length > 0) {
		for (const importer of graph.importers.get(stack.pop()) ?? []) {
			if (!seen.has(importer)) {
				seen.add(importer);
				stack.push(importer);
			}
		}
	}
	return seen;
}

const isEntry = file => /\.(server|client)\.tsx?$/.test(file) || /(^|\/)index\.tsx?$/.test(file);

/**
 * The files to edit: `leaf`, a module nothing imports in any of the graphs, with several imports
 * of its own; and `hub`, the module most files import directly in every graph.
 */
export function pickEdits(graphs) {
	const common = graphs[0].files.filter(f => graphs.every(g => g.importers.has(f)));
	const leaves = common
		.filter(f => !isEntry(f) && graphs.every(g => g.importers.get(f).size === 0))
		.map(f => ({ file: f, imports: Math.min(...graphs.map(g => g.imports.get(f).size)) }))
		.filter(l => l.imports >= 3)
		.sort((a, b) => b.imports - a.imports || a.file.localeCompare(b.file));
	const hubs = common
		.map(f => ({ file: f, importers: Math.min(...graphs.map(g => g.importers.get(f).size)) }))
		.sort((a, b) => b.importers - a.importers || a.file.localeCompare(b.file));
	return {
		leaf: leaves[0]?.file,
		leafImports: leaves[0]?.imports,
		hub: hubs[0]?.file,
		hubImporters: hubs[0]?.importers,
		hubDependents: Math.min(...graphs.map(g => dependents(g, hubs[0].file).size)),
	};
}

/** Appends to `file` a line that changes its Luau but not its exported types. */
export function applyEdit(dir, file, n, original) {
	const at = path.join(dir, "src", file);
	const text = n === 0 ? original : `${original.replace(/\n*$/, "\n")}\n// benchmark edit\nexport const benchmarkEdit: number = ${n};\n`;
	fs.writeFileSync(at, text);
}
