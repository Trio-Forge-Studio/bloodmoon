// node skills/check.mjs PROGRAM
//
// Is what skills/bloodmoon/SKILL.md says true of PROGRAM? In a small game of its own it runs every command of
// the file, compiles, lints and tests every example, and tries what the file says of the language. npm
// fetches the packages of the game.
import assert from "node:assert";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";

const program = path.resolve(process.argv[2] ?? "bloodmoon");
const repo = path.join(import.meta.dirname, "..");
const skill = fs.readFileSync(path.join(import.meta.dirname, "bloodmoon/SKILL.md"), "utf8");
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bloodmoon-skill-"));

// Commands that never end. The rest is tried.
const ENDLESS = ["npx bloodmoon -w"];
// What the file says does not compile.
const REFUSED = [
	"list.length", "text.length", "list.sort((a, b) => a - b)", "list.slice()", "list.concat(list)", "list.splice(0, 1)",
	"Object.keys(o)", "text.toUpperCase()", 'text.includes("a")', "text.trim()", 'text.startsWith("a")', "text[0]", "text.slice(0, 3)",
	"/a+/.test(text)", "Number(text)", "String(1)", "console.log(1)", "Math.max(1, 2)", "Date.now()", "setTimeout(() => {}, 1000)", "JSON.stringify(o)",
	"print(null)", "print(text == text)", "print(typeof text)", 'throw new Error("no")', "print(Vector3.one + Vector3.one)", "for (const k in o) print(k)",
	"var old = 1; print(old)", "print((o as any).a)", "class A { get b() { return 1; } } print(A)", "class A { #b = 1; c() { return this.#b; } } print(A)",
	"class Pet { bark() {} } task.spawn(new Pet().bark)", "print(Vector3 instanceof Part)", 'game.FindFirstChild("a").Destroy()', "// @ts-ignore\nprint(1)",
];
// What the file says of the language, as tests. Each begins with words that stand in the file.
const FACTS = {
	"list.size()": "expect([1, 2].size()).toBe(2);",
	"text.size()": 'expect("ab".size()).toBe(2);',
	"map.size()": 'expect(new Map([["a", 1]]).size()).toBe(1);',
	"list.sort((a, b) => a < b)": "expect([3, 1, 2].sort((a, b) => a < b)).toEqual([1, 2, 3]);",
	"[...list, ...other]": "expect([...[1], ...[2]]).toEqual([1, 2]);",
	"list.remove(i)": "const list = [1, 2, 3]; list.remove(0); expect(list).toEqual([2, 3]);",
	"list.unorderedRemove(i)": "const list = [1, 2, 3]; list.unorderedRemove(0); expect(list).toEqual([3, 2]);",
	"list.mapFiltered(…)": "expect([1, 2].mapFiltered(x => (x > 1 ? x : undefined))).toEqual([2]);",
	"for (const [key, value] of pairs(o))": "let sum = 0; for (const [, value] of pairs({ a: 1, b: 2 })) sum += value; expect(sum).toBe(3);",
	"text.upper()": 'expect("a".upper()).toBe("A");',
	'text.find("a", 1, true)[0] !== undefined': 'expect("ba".find("a", 1, true)[0]).toBe(2); expect("b".find("a", 1, true)[0]).toBe(undefined);',
	'text.match("^%s*(.-)%s*$")[0]': 'expect("  a b ".match("^%s*(.-)%s*$")[0]).toBe("a b");',
	"text.sub(1, 1)": 'expect("abcd".sub(1, 1)).toBe("a"); expect("abcd".sub(1, 3)).toBe("abc");',
	'for (const [word] of text.gmatch("%S+")) words.push(tostring(word))': 'const words = new Array<string>(); for (const [word] of "  a b ".gmatch("%S+")) words.push(tostring(word)); expect(words).toEqual(["a", "b"]);',
	'text.match("a+")[0] !== undefined': 'expect("baa".match("a+")[0]).toBe("aa");',
	"tonumber(text)": 'expect(tonumber("x")).toBe(undefined); expect(tonumber("4")).toBe(4);',
	"tostring(x)": 'expect(tostring(3)).toBe("3");',
	"math.max": "expect(math.max(1, 2)).toBe(2);",
	"task.delay(1, f)": "let done = false; task.delay(1, () => { done = true; }); task.wait(1.1); expect(done).toBe(true);",
	"JSONEncode(x)": 'expect(game.GetService("HttpService").JSONEncode([1])).toBe("[1]");',
	'typeIs(x, "string")': 'expect(typeIs("a" as unknown, "string")).toBe(true);',
	'throw "no"': 'let got: unknown; try { throw "no"; } catch (problem) { got = problem; } expect(tostring(got).find("no", 1, true)[0]).never.toBe(undefined);',
	"a.add(b)": "expect(Vector3.one.add(Vector3.one).mul(2).sub(Vector3.one).div(3)).toEqual(Vector3.one);",
	"gives indexes from 1": 'let first = 0; for (const [i] of pairs(["a"])) first = i as number; expect(first).toBe(1);',
	"replaces 0": "const coins = 0 as number | undefined; expect(coins || 5).toBe(5); expect(coins ?? 5).toBe(0);",
	"are false": 'const kinds = [0, 0 / 0].map(x => (x ? 1 : 0)); expect(kinds).toEqual([0, 0]); expect([""].map(x => (x ? 1 : 0))).toEqual([0]);',
	"have no order": 'const names = ["zeta", "alpha", "mid", "kilo", "beta", "omega"]; const map = new Map<string, number>(); for (const name of names) map.set(name, 1); const got = new Array<string>(); for (const [name] of map) got.push(name); expect(got).never.toEqual(names);',
	"`-1 % 3` is 2": "const x = -1 as number; expect(x % 3).toBe(2);",
	"const [ok, result] = pcall(load)": 'const [ok, result] = pcall(() => 4); expect(ok).toBe(true); expect(result).toBe(4);',
	'const [found] = text.find("a")': 'const [found] = "ba".find("a"); expect(found).toBe(2);',
	"task.wait(3)": "const before = os.clock(); task.wait(3); expect(os.clock() - before).toBeGreaterThan(2.9);",
};

const shell = (command, more = {}) => {
	const done = spawnSync(command, { cwd: dir, shell: true, encoding: "utf8", timeout: 120_000, ...more });
	return { status: done.status, said: `${done.stdout}${done.stderr}` };
};
const own = command => command.replace(/^npx bloodmoon/, `"${program}"`);
const run = (args, status = 0) => {
	const done = shell(`"${program}" ${args}`);
	assert.equal(done.status, status, `bloodmoon ${args} ended with ${done.status}: ${done.said}`);
	return done.said;
};
const write = (file, text) => {
	fs.mkdirSync(path.dirname(path.join(dir, file)), { recursive: true });
	fs.writeFileSync(path.join(dir, file), text);
};

const blocks = [...skill.matchAll(/^```(\w+)\n(.*?)^```$/gms)].map(([, language, text]) => ({ language, text }));
const of = language => blocks.filter(b => b.language === language).map(b => b.text);

try {
	const [config, lintAndFormat, rojo, flamework] = of("json").map(text => JSON.parse(text));
	config.compilerOptions = { ...config.compilerOptions, jsx: "react", jsxFactory: "React.createElement", jsxFragmentFactory: "React.Fragment" };
	write("tsconfig.json", JSON.stringify(config));
	write("package.json", JSON.stringify({ name: "moon-game", private: true, devDependencies: { "@rbxts/compiler-types": "3.0.0-types.0", "@rbxts/types": "1.0.965", "@rbxts/jest-globals": "3.21.0-ts.1", "@rbxts/react": "17.3.13-ts.1", "@rbxts/react-roblox": "17.3.13-ts.1", "@flamework/core": "1.3.2" } }));
	write("default.project.json", JSON.stringify(rojo));
	write("src/client/main.client.tsx", 'import React from "@rbxts/react";\nimport { createRoot } from "@rbxts/react-roblox";\n\nconst player = game.GetService("Players").LocalPlayer;\ncreateRoot(player.WaitForChild("PlayerGui")).render(<screengui />);\n');
	write("src/shared/moon.ts", 'export function createMoon() {\n  const moon = new Instance("Part");\n  moon.Anchored = true;\n  return moon;\n}\n');
	write("src/shared/moon.spec.ts", 'import { expect, it } from "@rbxts/jest-globals";\nimport { createMoon } from "./moon";\n\nit("hangs in the air", () => {\n  expect(createMoon().Anchored).toBe(true);\n});\n');
	write("src/server/main.server.ts", 'import { createMoon } from "../shared/moon";\n\ncreateMoon().Parent = game.GetService("Workspace");\n');
	write("error.txt", "ReplicatedStorage.shared.moon:4: attempt to index nil with 'Anchored'\n");
	const npm = shell("npm install --silent --no-audit --no-fund --ignore-scripts");
	assert.equal(npm.status, 0, npm.said);
	// `bloodmoon` itself, whose version need not be on npm yet: its declarations, as release/npm/pack.mjs packs them.
	const version = /^ {4}version: "([^"]+)"$/m.exec(fs.readFileSync(path.join(repo, "apps/bloodmoon/package.blood"), "utf8"))[1];
	write("node_modules/bloodmoon/package.json", JSON.stringify({ ...JSON.parse(fs.readFileSync(path.join(repo, "release/npm/bloodmoon/package.json"), "utf8")), version }));
	const library = path.join(repo, "packages/library/modules");
	for (const f of fs.readdirSync(library, { recursive: true })) if (f.endsWith(".d.ts")) write(path.join("node_modules/bloodmoon", f), fs.readFileSync(path.join(library, f)));

	// The examples.
	let examples = 0;
	for (const language of ["ts", "tsx"]) for (const text of of(language)) write(`src/shared/example${++examples}${text.includes("jest-globals") ? ".spec" : ""}.${language}`, text);
	assert.equal(run(""), "", "a build that works says nothing");
	run("lint");
	for (const [i, text] of of("json").entries()) write(`written/${i}.json`, text);
	run("fmt --check src/shared written");
	fs.rmSync(path.join(dir, "written"), { recursive: true });
	// The files above were written in one line, and the commands below look at all of them.
	run("fmt package.json tsconfig.json default.project.json");
	console.log(`skill: ${examples} examples build, are formatted, and pass the linter`);

	// The commands, those of the blocks and those in the text.
	const commands = new Set(of("sh").flatMap(text => text.split("\n")).map(line => line.replace(/\s+#.*/, "").trim()).filter(Boolean));
	for (const [, inline] of skill.matchAll(/`(npx\s+bloodmoon[^`]*)`/g)) commands.add(inline.replace(/\s+/g, " "));
	for (const command of commands) {
		assert.match(command, /^npx bloodmoon/, "a command of another program is not tried here");
		if (ENDLESS.includes(command)) continue;
		const { status, said } = shell(own(command));
		assert.equal(status, 0, `${command} ended with ${status}: ${said}`);
	}
	for (const name of ["game.rbxl", "sourcemap.json"]) assert.ok(fs.statSync(path.join(dir, name)).size > 0, name);
	console.log(`skill: ${commands.size} commands work`);

	assert.match(run("trace error.txt"), /^src\/shared\/moon\.ts:3: /, "trace gives the line of TypeScript");

	run("pack -o whole.rbxlx");
	write("default.project.json", JSON.stringify({ ...rojo, globIgnorePaths: ["**/*.spec.luau"] }));
	run("pack -o release.rbxlx");
	const names = file => fs.readFileSync(path.join(dir, file), "utf8").includes("moon.spec");
	assert.deepEqual([names("release.rbxlx"), names("whole.rbxlx")], [false, true], "globIgnorePaths leaves the specs out of the place");
	run("test moon");
	write("default.project.json", JSON.stringify(rojo));

	write("bloodmoon.json", JSON.stringify(lintAndFormat));
	run("lint");
	run("fmt --check src/shared/moon.ts", 1);
	fs.rmSync(path.join(dir, "bloodmoon.json"));

	// The table and the list of what surprises.
	for (const words of Object.keys(FACTS)) assert.ok(skill.includes(words), `the skill no longer says: ${words}`);
	write("src/shared/facts.spec.ts", `import { expect, it } from "@rbxts/jest-globals";\n${Object.entries(FACTS).map(([name, body]) => `it(${JSON.stringify(name)}, () => { ${body} });\n`).join("")}`);
	run("test facts");
	fs.rmSync(path.join(dir, "src/shared/facts.spec.ts"));
	console.log(`skill: ${Object.keys(FACTS).length} statements on the language are true`);
	for (const [i, code] of REFUSED.entries()) {
		write("src/shared/refused.ts", `const list = [1, 2]; const text = "a" as string; const o = { a: 1 };\nexport function refused${i}() {\n${code};\n}\nprint(list, text, o);\n`);
		assert.match(run("", 1), /refused\.ts:[34]:\d+: error/, code);
	}
	fs.rmSync(path.join(dir, "src/shared/refused.ts"));
	console.log(`skill: ${REFUSED.length} habits from JavaScript are refused`);

	// Flamework, turned on as the file says.
	write("tsconfig.json", JSON.stringify({ ...config, compilerOptions: { ...config.compilerOptions, ...flamework.compilerOptions } }));
	write("src/server/services/moon.ts", 'import { OnStart, Service } from "@flamework/core";\n\n@Service()\nexport class MoonService implements OnStart {\n  onStart() {}\n}\n');
	write("src/server/main.server.ts", 'import { Flamework } from "@flamework/core";\n\nFlamework.addPaths("src/server/services");\nFlamework.ignite();\n');
	run("");
	assert.ok(fs.existsSync(path.join(dir, "flamework.build")), "flamework.build");
	console.log("skill: a service of Flamework builds");
} finally {
	fs.rmSync(dir, { recursive: true, force: true, maxRetries: 5 });
}
