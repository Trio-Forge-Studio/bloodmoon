// What a build wrote, and how it compares with the reference build of the same source.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { explain } from "./divergences.mjs";

/** Files a build may leave that are not output: incremental state and Flamework's cache. */
const IGNORED = [/\.tsbuildinfo$/, /\.buildinfo$/, /(^|\/)flamework\.build$/];

/**
 * The first line names the compiler's version (`-- Compiled with roblox-ts v3.0.0-dev-d850993`),
 * and an npm build of a commit names it differently from a build of the same commit from source.
 * Every other byte counts.
 */
const HEADER = /^-- Compiled with roblox-ts v\S+\r?\n/;

/** `{ relative path: sha256 }` of what `outputs` read, without the version line. */
export function hashes(texts) {
	return Object.fromEntries(Object.entries(texts).map(([file, text]) => [file, crypto.createHash("sha256").update(text.replace(HEADER, ""), "latin1").digest("hex")]));
}

/** `{ relative path: text }` of everything under `out/` and `include/`, read as bytes (latin1). */
export function outputs(dir) {
	const files = {};
	for (const root of ["out", "include"]) {
		const base = path.join(dir, root);
		if (!fs.existsSync(base)) continue;
		const walk = at => {
			for (const entry of fs.readdirSync(at, { withFileTypes: true })) {
				const p = path.join(at, entry.name);
				if (entry.isDirectory()) walk(p);
				else {
					const rel = `${root}/${path.relative(base, p).replaceAll(path.sep, "/")}`;
					if (IGNORED.some(re => re.test(rel))) continue;
					files[rel] = fs.readFileSync(p, "latin1");
				}
			}
		};
		walk(base);
	}
	return files;
}

/**
 * Counts of files that are identical, different, missing (only the reference has them) and extra.
 * With the texts of both builds and the kinds of divergence a compiler documents, each different
 * file is either put down to those kinds (`documented`) or left `unexplained`. `own` names the files of `want` that are not the
 * reference's (lib/own.mjs); those that are identical are counted.
 */
export function compare(got, want, { gotTexts, wantTexts, divergences = {}, own = [] } = {}) {
	const result = { identical: 0, different: 0, missing: 0, extra: 0, differentFiles: [], missingFiles: [], extraFiles: [] };
	for (const [file, hash] of Object.entries(want)) {
		if (!(file in got)) {
			result.missing++;
			result.missingFiles.push(file);
		} else if (got[file] === hash) result.identical++;
		else {
			result.different++;
			result.differentFiles.push(file);
		}
	}
	for (const file of Object.keys(got)) {
		if (!(file in want)) {
			result.extra++;
			result.extraFiles.push(file);
		}
	}
	for (const list of [result.differentFiles, result.missingFiles, result.extraFiles]) list.sort();
	result.documented = {};
	result.unexplainedFiles = [];
	for (const file of result.differentFiles) {
		const kinds = gotTexts && wantTexts && Object.keys(divergences).length > 0 ? explain(gotTexts[file], wantTexts[file], divergences) : undefined;
		if (kinds) for (const kind of kinds) result.documented[kind] = (result.documented[kind] ?? 0) + 1;
		else result.unexplainedFiles.push(file);
	}
	result.unexplained = result.unexplainedFiles.length;
	if (own.length > 0) result.own = own.filter(file => got[file] === want[file]).length;
	return result;
}

export const luauOnly = files => Object.fromEntries(Object.entries(files).filter(([f]) => f.startsWith("out/")));
