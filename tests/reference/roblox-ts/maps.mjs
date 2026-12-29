// node tests/reference/roblox-ts/maps.mjs --write               tests/fixtures/maps/NAME.d.ts.map of each NAME.ts there
// node tests/reference/roblox-ts/maps.mjs FILE.ts...            each line of the declarations, and which place in the
//                                            source TypeScript 6.0.3 says each part of it is from
// node tests/reference/roblox-ts/maps.mjs FILE.ts MADE.map      the same, by a map that Bloodmoon made
import "../typescript/on-six.mjs";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const here = import.meta.dirname;
const ts = createRequire(path.join(here, "node_modules/roblox-ts/package.json"))("typescript");
const own = path.join(here, "../../fixtures/maps");

const args = process.argv.slice(2);
const writing = args[0] === "--write";
const given = args.length === 2 && args[1].endsWith(".map") ? args.pop() : "";
const files = writing ? fs.readdirSync(own).filter(f => /(?<!\.d)\.tsx?$/.test(f)).map(f => path.join(own, f)) : args.map(f => path.resolve(f));

const config = ts.readConfigFile(path.join(here, "tsconfig.json"), ts.sys.readFile).config;
const { options } = ts.convertCompilerOptionsFromJson(config.compilerOptions, here);
Object.assign(options, { rootDir: undefined, outDir: undefined, noEmit: false, declaration: true, declarationMap: true });
if (ts.version.startsWith("6.")) Object.assign(options, { stableTypeOrdering: true, ignoreDeprecations: "6.0" });
const host = ts.createCompilerHost(options);
host.getCurrentDirectory = () => here;

/** The mappings of a map: for each line, `[column, line, column]` with the last two of the source. */
function decoded(mappings) {
	const digits = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
	let line = 0;
	let column = 0;
	return mappings.split(";").map(text => {
		let made = 0;
		return (text === "" ? [] : text.split(",")).map(part => {
			const numbers = [];
			let value = 0;
			let shift = 0;
			for (const c of part) {
				const digit = digits.indexOf(c);
				value |= (digit & 31) << shift;
				shift += 5;
				if (digit & 32) continue;
				numbers.push(value & 1 ? -(value >> 1) : value >> 1);
				value = shift = 0;
			}
			made += numbers[0];
			line += numbers[2];
			column += numbers[3];
			return [made, line, column];
		});
	});
}

for (const file of files) {
	const program = ts.createProgram([file], options, host);
	const made = new Map();
	program.emit(program.getSourceFile(file), (name, text) => made.set(name.replace(/^.*\.d\.ts/, ""), text), undefined, true);
	if (writing) {
		fs.writeFileSync(file.replace(/\.tsx?$/, ".d.ts.map"), made.get(".map"));
		continue;
	}
	const source = fs.readFileSync(file, "utf8").split(/\r?\n/);
	const lines = made.get("").split("\n");
	decoded(JSON.parse(given === "" ? made.get(".map") : fs.readFileSync(given, "utf8")).mappings).forEach((parts, i) => {
		console.log(lines[i]);
		parts.forEach(([at, line, column], k) => {
			console.log(`  ${String(at).padStart(4)} ${JSON.stringify(lines[i].slice(at, parts[k + 1]?.[0])).padEnd(34)} ${line + 1}:${column} ${JSON.stringify(source[line]?.slice(column, column + 24))}`);
		});
	});
}
