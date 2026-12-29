// node packages/types/write.mjs REFERENCE [--check]
// Writes `packages/types/roblox/generated/` from REFERENCE, a checkout of https://github.com/Roblox/creator-docs, and from what
// `packages/types/known/` says by hand. Prints each place that neither of them settles: there the type is on the safe side.
// With --check it writes nothing, and ends with 1 when a file is not what it would write. Before the first time:
// npm ci in this folder.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import YAML from "yaml";
import { writeEnums } from "./write/enums.mjs";
import { readKnown } from "./write/known.mjs";
import { memberWriter, own } from "./write/members.mjs";
import { comment, readReference } from "./write/reference.mjs";
import { typeReader } from "./write/types.mjs";

const here = import.meta.dirname;
const [folder, flag] = process.argv.slice(2);
if (!folder) throw new Error("which folder has Roblox's reference?");
const reference = readReference(folder);
const commit = execFileSync("git", ["-C", folder, "rev-parse", "--short=12", "HEAD"], { encoding: "utf8" }).trim();
const known = readKnown(path.join(here, "known"));

const more = YAML.parse(fs.readFileSync(path.join(here, "known/enums.yaml"), "utf8"));
for (const one of more) {
	const there = reference.enums.find(e => e.name === one.name);
	if (!there) reference.enums.push(one);
	else there.also = one.also;
}
reference.enums.sort((a, b) => (a.name < b.name ? -1 : 1));

const RENAMED = { Object: "RBXObject" };
const classes = new Map(reference.classes.map(c => [c.name, c]));
const enums = new Set(reference.enums.map(e => e.name));
const datatypes = new Set(reference.datatypes.map(d => d.name));
const by_hand = new Set();
for (const f of fs.readdirSync(path.join(here, "roblox"))) {
	if (!f.endsWith(".d.ts")) continue;
	const text = fs.readFileSync(path.join(here, "roblox", f), "utf8");
	for (const [, name] of text.matchAll(/^(?:declare )?(?:interface|type) (\w+)/gm)) by_hand.add(name);
}
const nameOf = word => {
	const [, kind, name] = /^(?:(Enum|Datatype)\.)?(.+)$/.exec(word);
	if (kind !== "Datatype" && enums.has(name)) return `Enum.${name}`;
	if (datatypes.has(name) || by_hand.has(name)) return name;
	return classes.has(name) ? (RENAMED[name] ?? name) : undefined;
};

const open = [];
const write = memberWriter({
	read: typeReader(nameOf),
	known,
	classes: new Set([...classes.keys()].map(c => RENAMED[c] ?? c)),
	tell: (place, why) => open.push(`${place}: ${why}`),
});

const HEAD = `// Written by packages/types/write.mjs: do not edit it. What the reference leaves open is said in packages/types/known/.
// From the engine reference of Roblox (https://github.com/Roblox/creator-docs, ${commit}, Studio ${reference.studio}), (c) Roblox Corporation,
// under CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). Changed by us: turned into TypeScript, descriptions cut
// short, types made more exact. Roblox has no part in this file.
`;
const DOCS = "https://create.roblox.com/docs/reference/engine";
const sorted = list => [...(list ?? [])].sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));

// --- Classes

const GAME = "None";
const PLUGIN = "PluginSecurity";
const readSecurity = m => (typeof m.security === "string" ? m.security : (m.security?.read ?? GAME));

function membersOf(c, security) {
	const mine = list => sorted(list).filter(m => readSecurity(m) === security && !m.tags.includes("NotScriptable"));
	return [
		...mine(c.properties).map(m => write.property(m, m.tags.includes("ReadOnly") || m.security.write !== security)),
		...mine(c.methods).map(write.method),
		...mine(c.events).map(write.event),
		...mine(c.callbacks).map(write.callback),
	].join("");
}

const added = name => (known.lines(`${name}.+`) ?? []).map(line => `\t${line};\n`).join("");

let classText = HEAD;
let pluginText = `${HEAD}/// <reference path="../index.d.ts" />\n`;
for (const c of reference.classes) {
	const name = RENAMED[c.name] ?? c.name;
	const base = c.inherits[0] && (RENAMED[c.inherits[0]] ?? c.inherits[0]);
	const [head] = known.lines(c.name) ?? [`interface ${name}${base ? ` extends ${base}` : ""}`];
	classText += `${comment("", c, `[Creator Hub](${DOCS}/classes/${c.name})`)}${head} {\n\treadonly _nominal_${c.name}: unique symbol;\n${added(c.name)}${membersOf(c, GAME)}}\n`;
	const members = membersOf(c, PLUGIN);
	if (members) pluginText += `${head.replace(/ extends .*/, "")} {\n${members}}\n`;
}

pluginText += "/** The plugin that runs this script. */\ndeclare const plugin: Plugin;\n";

const isInstance = c => c.name === "Instance" || (c.inherits[0] !== undefined && isInstance(classes.get(c.inherits[0])));
const map = (head, list) => `${head} {\n${list.map(c => `\t${c.name}: ${RENAMED[c.name] ?? c.name};\n`).join("")}}\n`;
const is = tag => c => c.tags.includes(tag);
const instances = reference.classes.filter(isInstance);
const services = instances.filter(is("Service"));
const creatable = instances.filter(c => !is("NotCreatable")(c) && !is("Service")(c));
classText += "/** The services by name, for `game.GetService`. */\n" + map("interface Services", services);
classText += "/** The classes that `new Instance` makes, by name. */\n" + map("interface CreatableInstances", creatable);
classText +=
	"/** Every class of instances by name. */\n" +
	map(
		"interface Instances extends Services, CreatableInstances",
		instances.filter(c => !services.includes(c) && !creatable.includes(c)),
	);
classText += "/** Every class by name, also those whose values are no instances. */\n" + map("interface Objects extends Instances", reference.classes.filter(c => !isInstance(c)));

// --- Data types

const SIGNS = { "+": "add", "-": "sub", "*": "mul", "/": "div", "//": "idiv" };

function operators(d) {
	const found = new Map();
	for (const o of d.math_operations ?? []) {
		if (o.type_a !== d.name) throw new Error(`${d.name}: ${o.type_a} ${o.operation} ${o.type_b}`);
		const at = `${SIGNS[o.operation]}|${o.return_type}`;
		found.set(at, [...(found.get(at) ?? []), o.type_b]);
	}
	return [...found]
		.map(([at, others]) => {
			const [name, back] = at.split("|");
			const sign = Object.keys(SIGNS).find(s => SIGNS[s] === name);
			return `\t/** \`a ${sign} b\` */\n\t${name}(other: ${others.join(" | ")}): ${back};\n`;
		})
		.join("");
}

if (reference.brick_colors.length < 200) throw new Error("the page of BrickColor has another table");
let dataText = `${HEAD}/** The names of the brick colors. */\ntype BrickColorName = ${reference.brick_colors.map(n => JSON.stringify(n)).join(" | ")};\n`;
for (const d of reference.datatypes) {
	if (known.isOut(d.name)) continue;
	const [head] = known.lines(d.name) ?? [`interface ${d.name}`];
	const about = comment("", d, `[Creator Hub](${DOCS}/datatypes/${d.name})`);
	const methods = sorted(d.methods).map(write.method);
	if (d.name !== "Instance") {
		const fields = sorted(d.properties).map(m => write.property(m, !known.lines(`${d.name}.*`)));
		dataText += `${about}${head} {\n\treadonly _nominal_${d.name}: unique symbol;\n${fields.join("")}${methods.join("")}${operators(d)}}\n`;
	}
	const fixed = [...d.constructors, ...d.constants].filter(m => m.type);
	const makers = d.constructors.filter(m => !m.type);
	const makes = [
		...sorted(fixed).map(m => write.property(m, true)),
		...sorted(makers).map(m => write.maker(m, d.name)),
		...sorted(d.functions).map(write.fixed),
	];
	if (makes.length) dataText += `interface ${d.name}Constructor {\n${makes.join("")}}\ndeclare const ${d.name}: ${d.name}Constructor;\n`;
}
dataText +=
	"/** Roblox's data types by the name that `typeOf` gives, beside Luau's own. */\ninterface CheckableTypes extends CheckablePrimitives {\n" +
	reference.datatypes.map(d => `\t${d.name}: ${d.name};\n`).join("") +
	"}\n";

// --- What came out

const files = { "classes.d.ts": classText, "plugin.d.ts": pluginText, "data.d.ts": dataText, "enums.d.ts": HEAD + writeEnums(reference.enums, DOCS) };
const unused = known.unused();
if (unused.length) throw new Error(unused.join("\n"));
let is_old = false;
for (const [name, text] of Object.entries(files)) {
	const file = path.join(here, "roblox/generated", name);
	if (flag !== "--check") fs.writeFileSync(file, text);
	else if (!fs.existsSync(file) || fs.readFileSync(file, "utf8") !== text) {
		is_old = true;
		console.log(`${name} is old`);
	}
}
for (const line of open.sort()) console.log(line);
console.log(`${classes.size} classes, ${enums.size} enums, ${datatypes.size} data types; ${open.length} places on the safe side`);
if (is_old) process.exit(1);
