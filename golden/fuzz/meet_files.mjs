// Projects of several files for `meet.mjs`: what one of them exports, in every way there is, the others import, pass
// on and use inside the programs of `meetings.mjs`. Files may import one another in a circle.
import { random } from "./gen.mjs";
import { meeting } from "./meetings.mjs";

const servedUses = r => [`use(${r}.run(p++));`, `if (${r}.n) use(1);`, `use(${r}.o ? 1 : 2, !${r}.n);`, `for (const xN of ${r}.items) use(xN);`, `use([...${r}.items]);`, `use(${r}.two());`, `const { run: runN, n: nN } = ${r}; use(nN, runN);`, `const [xN] = ${r}.items; use(xN);`, `use(\`\${${r}.n}\`, ${r}.items.size());`, `while (${r}.o) use(${r}.run(1));`, `use([${r}].map(x => x.run(1)));`, `const rN = ${r}; use(rN.n && rN.run(2), rN.items === undefined);`, `const wN = ${r}.two(); use(wN);`];

/** What a file can export: `text(k)` writes it, and `uses(r)` are statements with it, named `r`. An `N` in a name is replaced. */
export const KINDS = {
	counter: { text: k => `export let count${k} = ${k};\ncount${k} += 1;`, name: k => `count${k}`, uses: r => [`use(${r});`, `fns.push(() => ${r});`, `use(p + ${r}, { c: ${r} });`, `use(\`\${${r}}\`);`, `for (let iN = 0; iN < ${r}; iN++) use(iN);`] },
	bump: { text: k => `let own${k} = 0;\nexport function bump${k}(by = 1) { own${k} += by; return own${k}; }`, name: k => `bump${k}`, uses: r => [`${r}();`, `use(${r}(p++));`, `use([1, 2].map(x => ${r}(x)));`, `fns.push(() => ${r}());`, `use(call(${r}));`] },
	klass: { text: k => `export class Base${k} { static made = 0; n = ${k}; constructor(readonly x = 1) { Base${k}.made++; } go(x: number) { return x + this.n; } static create() { return new Base${k}(); } }`, name: k => `Base${k}`, uses: r => [`use(new ${r}(p++).go(1));`, `use(${r}.create(), ${r}.made);`, `class XN extends ${r} { constructor() { super(num()); } go(x: number) { return super.go(x) + 1; } } use(new XN().go(2));`, `class YN extends ${r} { v = this.n; } use(new YN(3).v);`, `use(rec() as unknown instanceof ${r});`, `const kN: ${r} = new ${r}(); use(kN.x);`, `const KN = ${r}; use(new KN());`] },
	fixed: { text: k => `export const enum Fixed${k} { A, B = 4, C = "c", D = B * 2 }`, name: k => `Fixed${k}`, uses: r => [`use(${r}.A, ${r}["C"]);`, `switch (p as number) { case ${r}.B: use(1); break; case ${r}.D: use(2); }`, `use({ [${r}.C]: 1 });`, `const eN: ${r} = ${r}.B; use(eN);`, `use(p === (${r}.D as number) ? ${r}.A : p);`] },
	list: { text: k => `export enum List${k} { A, B = 4, C = "c" }`, name: k => `List${k}`, uses: r => [`use(${r}.A, ${r}.C);`, `use(${r}[p]);`, `const eN: ${r} = ${r}.B; use(eN);`, `use(${r});`] },
	space: { text: k => `export namespace Space${k} { export const v = ${k}; export let w = 2; export function f(x: number) { return (w += x); } export namespace In { export const z = 3; export class Held { q = z; } } }`, name: k => `Space${k}`, uses: r => [`use(${r}.v, ${r}.w, ${r}.f(1));`, `use(new ${r}.In.Held().q + ${r}.In.z);`, `${r}.w = p++;`, `const { v: vN } = ${r}; use(vN);`, `class ZN extends ${r}.In.Held {} use(new ZN());`, `fns.push(() => ${r}.w);`] },
	object: { text: k => `export const thing${k} = { n: ${k}, m(x: number) { return this.n + x; }, f: (x: number) => x, r: { s: "s" } };`, name: k => `thing${k}`, uses: r => [`use(${r}.m(1), ${r}.f(2));`, `use(${r}.n++);`, `const { n: nN, r: { s: sN }, ...oN } = ${r}; use(nN, sN, oN);`, `use({ ...${r}, n: p });`, `${r}.r.s += "x";`, `use(${r}?.r);`] },
	tuple: { text: k => `export function pair${k}(x: number) { return $tuple(x, "s"); }`, name: k => `pair${k}`, uses: r => [`const [uN, tN] = ${r}(p++); use(tN, uN);`, `use(...${r}(1));`, `use(${r}(2)[1]);`, `use([...${r}(3)]);`] },
	parts: { text: k => `export const { a: first${k}, b: [second${k} = 3] = [], ...others${k} } = { a: 1, b: [2] as number[] | undefined, c: 4 };`, name: k => `first${k}`, uses: r => [`use(${r});`, `p += ${r};`] },
	generator: { text: k => `export function* steps${k}(n = 2) { while (n-- > 0) yield n; }`, name: k => `steps${k}`, uses: r => [`for (const x of ${r}()) use(x);`, `use([...${r}(3)]);`] },
	later: { text: k => `export async function later${k}() { return ${k}; }`, name: k => `later${k}`, uses: r => [`use(${r}());`, `${r}().then(x => use(x + p));`] },
	arrow: { text: k => `export const arrow${k} = (x: number, ...more: number[]) => x + more.size();`, name: k => `arrow${k}`, uses: r => [`use(${r}(1, 2, p));`, `use(xs.map(x => ${r}(x)));`, `use(${r});`] },
	// What stands behind these types decides what the others write: a call with `.` or `:`, a test, a loop.
	served: { text: k => `export interface Served${k} { run(x: number): number; n: number; items: number[]; o?: number; two(): number }\nexport declare const served${k}: Served${k};\nexport const get${k} = () => served${k};`, name: k => `get${k}`, uses: r => servedUses(`${r}()`) },
	holder: { text: k => `interface Inner${k} { run(x: number): number; n: number; items: number[]; o?: number; two(): number }\nexport class Holder${k}<T = Inner${k}> { constructor(public held: T) {} give() { return this.held; } }\nexport function hold${k}() { return new Holder${k}(undefined as unknown as Inner${k}); }`, name: k => `hold${k}`, uses: r => [...servedUses(`${r}().give()`), ...servedUses(`${r}().held`)] },
	type: { text: k => `export interface Shape${k} { s: number }\nexport type Either${k} = Shape${k} | undefined;`, name: k => `Shape${k}`, uses: r => [`let yN: ${r} | undefined; use(yN);`, `use({ s: p } as ${r});`, `use(((x: ${r}) => x.s)({ s: 1 }));`], isType: true },
};
const DEFAULTS = {
	bump: k => `export default function (x = 1) { return x + ${k}; }`, arrow: k => `export default (x: number, ...more: number[]) => x + more.size();`, klass: k => `export default class { static made = 0; n = 1; constructor(readonly x = 1) {} go(x: number) { return x; } static create() { return new this(); } }`,
	object: () => `export default { n: 1, m(x: number) { return this.n + x; }, f: (x: number) => x, r: { s: "s" } };`, later: () => `export default async function () { return 1; }`, generator: () => `export default function* (n = 2) { yield n; }`,
};
const JSONS = ["data.json", "deep/more.json"];

/** The path that `from` imports `to` by. */
export function route(from, to) {
	const [a, b] = [from.split("/").slice(0, -1), to.replace(/\.tsx?$/, "").split("/")];
	if (b.at(-1) === "index") b.pop();
	while (a.length > 0 && b.length > 0 && a[0] === b[0]) a.shift(), b.shift();
	return `${a.length === 0 ? "./" : "../".repeat(a.length)}${b.join("/")}`.replace(/(?<=\.)\/$/, "");
}

/** What a file with elements makes them of, and what declares them for every file. */
const ELEMENTS = "declare namespace React { function createElement(...xs: unknown[]): JSX.Element; const Fragment: unique symbol; }\ndeclare function Box(props: { a?: number; b?: string; children?: unknown }): JSX.Element;";
export const JSX = { "elements.d.ts": "declare namespace JSX {\ninterface Element { made: true }\ninterface ElementChildrenAttribute { children: unknown }\ninterface IntrinsicElements { [name: string]: any }\n}\n" };
const MARKUP = ["use(<Box a={p++} />);", "use(<Box a={p} b=\"x\">{xs.map(x => <Box a={x} />)}</Box>);", "const elN = <frame>{p > 1 ? <Box /> : undefined}{p++}</frame>; use(elN);", "use(<><Box {...{ a: p++ }} b={str} /> text {str}</>);", "fns.push(() => <Box a={p} />);", "use(opt && <Box a={opt.n} />);", "for (const x of xs) use(<Box a={x}><Box /></Box>);"];

/** The files of the project of `seed`. */
export function project(seed) {
	const next = random(seed * 31 + 7);
	const pick = list => list[Math.floor(next() * list.length)];
	const chance = x => next() < x;
	const names = ["a.ts", "b.ts", "deep/c.ts", "deep/index.ts", "main.server.ts"].slice(0, 2).concat(chance(0.6) ? ["deep/c.ts"] : [], chance(0.7) ? ["deep/index.ts"] : [], ["main.ts"]);
	const files = new Map(names.map(name => [name, { heads: [], tail: [], exports: new Map(), extra: [], own: [] }]));
	const json = chance(0.35) ? pick(JSONS) : undefined;
	let id = 0;
	// First what each has of its own, so that a circle can import what comes later.
	for (const [name, file] of files) {
		if (name === "main.ts") continue;
		const amount = 1 + Math.floor(next() * 3);
		for (let i = 0; i < amount; i++) {
			const kind = pick(Object.keys(KINDS));
			const k = id++;
			let text = KINDS[kind].text(k);
			const own = KINDS[kind].name(k);
			let given = own;
			if (chance(0.2) && !/^export const \{/.test(text) && kind !== "type") {
				// Exported by a list, under its own name or another.
				given = chance(0.5) ? own : `other${k}`;
				text = `${text.replace(/^export /gm, "")}\nexport { ${own === given ? own : `${own} as ${given}`} };`;
			}
			file.own.push(text);
			file.exports.set(given, kind);
			file.extra.push(...KINDS[kind].uses(own));
		}
		if (chance(0.4)) {
			const kind = pick(Object.keys(DEFAULTS));
			file.own.push(DEFAULTS[kind](id));
			file.exports.set("default", kind);
		}
	}
	// Then what goes from one to another.
	const order = [...files.keys()];
	order.forEach((name, at) => {
		const file = files.get(name);
		const amount = name === "main.ts" ? 2 + Math.floor(next() * 3) : Math.floor(next() * 3);
		const starred = new Set();
		for (let i = 0; i < amount; i++) {
			// Mostly what stands before, now and then in a circle.
			const from = pick(order.filter((other, j) => other !== name && other !== "main.ts" && (j < at || chance(0.25))));
			if (from === undefined) continue;
			const path = route(name, from);
			const theirs = [...files.get(from).exports];
			if (theirs.length === 0) continue;
			const [thing, kind] = pick(theirs);
			const { uses, isType } = KINDS[kind];
			const mine = `t${id++}`;
			const roll = next();
			if (roll < 0.3) {
				const same = thing !== "default" && chance(0.5) && !file.heads.some(h => new RegExp(`\\b${thing}\\b`).test(h)) && !file.exports.has(thing);
				file.heads.push(thing === "default" && chance(0.6) ? `import ${mine} from "${path}";` : `import { ${isType && chance(0.4) ? "type " : ""}${same ? thing : `${thing} as ${mine}`} } from "${path}";`);
				file.extra.push(...uses(same ? thing : mine));
				if (chance(0.25)) {
					// Passed on after it was used here.
					file.tail.push(isType ? `export type { ${same ? thing : mine} as passed${id} };` : `export { ${same ? thing : mine} as passed${id} };`);
					file.exports.set(`passed${id}`, kind);
				}
			} else if (roll < 0.55) {
				file.heads.push(`import * as ${mine} from "${path}";`);
				for (const [one, its] of theirs) file.extra.push(...KINDS[its].uses(`${mine}.${one}`));
				if (chance(0.2)) file.extra.push(`use(${mine});`);
			} else if (roll < 0.7) {
				file.tail.push(`export { ${thing} as passed${id} } from "${path}";`);
				file.exports.set(`passed${id}`, kind);
			} else if (roll < 0.85) {
				if (starred.has(from)) continue;
				starred.add(from);
				file.tail.push(`export * from "${path}";`);
				for (const [one, its] of theirs) if (one !== "default" && !file.exports.has(one)) file.exports.set(one, its);
			} else if (roll < 0.89 && /object|served|holder|klass/.test(kind)) {
				// On under a type that nobody writes.
				file.heads.push(`import { ${thing} as ${mine} } from "${path}";`);
				file.tail.push(`export const via${id} = ${kind === "object" || kind === "klass" ? mine : `() => ${mine}()`};`);
				file.exports.set(`via${id}`, kind);
			} else if (roll < 0.92) {
				file.tail.push(`export * as space${id} from "${path}";`);
			} else if (kind === "space" && thing !== "default") {
				file.heads.push(`import { ${thing} as ${mine} } from "${path}";\nimport ${mine}In = ${mine}.In;`);
				file.extra.push(`use(new ${mine}In.Held().q, ${mine}In.z);`);
			} else file.heads.push(`import "${path}";`);
		}
		if (json && chance(0.4)) {
			const mine = `t${id++}`;
			file.heads.push(chance(0.5) ? `import ${mine} from "${route(name, json)}";` : `import * as ${mine} from "${route(name, json)}";`);
			file.extra.push(`use(${mine}.a, ${mine}.list[0], ${mine}.w.b);`, `const { a: aN, w: { b: bN } } = ${mine}; use(aN, bN);`);
		}
	});
	const out = {};
	for (const [name, file] of files) {
		const isMarkup = chance(0.2);
		const made = meeting(seed * 13 + name.length, { extra: isMarkup ? [...file.extra, ...MARKUP] : file.extra, parts: 1 + Math.floor(next() * 2), top: `${[...file.heads, ...(isMarkup ? [ELEMENTS] : []), ...file.own].join("\n")}\n`, exports: false });
		out[isMarkup ? name.replace(/\.ts$/, ".tsx") : name] = `${made.text}${file.tail.join("\n")}\n`;
	}
	if (json) out[json] = `{ "a": 1, "list": [1, 2], "w": { "b": "s" } }\n`;
	return out;
}
