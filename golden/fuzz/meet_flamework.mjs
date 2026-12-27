// Programs for `flamework.mjs --met`: Flamework's decorators and macros inside the programs of `meetings.mjs`, and
// those inside its services and components. `lib` has what `main` asks for by its types.
import { random } from "./gen.mjs";
import { Maker, meeting } from "./meetings.mjs";

const TYPES = ["Item", "Kind", "Item | undefined", "Item[]", "Map<string, Item>", "{ a: number; b?: Item }", "\"x\" | \"y\"", "[number, string]", "Fixed", "Part", "(x: number) => void", "Partial<Item>", "Item[\"tags\"]", "Wrapped<Item>", "number | string", "Listed"];
const LIB = [
	"import { Service, OnStart, OnInit, Flamework, Dependency } from \"@flamework/core\";",
	"export interface Item { name: string; count: number; tags: Set<string>; part?: Part; inner: { deep: boolean } }",
	"export type Kind = { kind: \"a\"; x: number } | { kind: \"b\"; y: string };\nexport type Wrapped<T> = { value: T; more?: T[] };",
	"export const enum Fixed { A, B = 4, C = \"c\" }\nexport enum Listed { A, B = 4 }",
	"@Service()\nexport class Shop implements OnStart {\n\tprice = 1;\n\tonStart() {}\n\tsell(x: number) { return (this.price += x); }\n\tstatic kept = Flamework.id<Item>();\n}",
	"@Service({ loadOrder: 2 })\nexport class Bank implements OnInit {\n\tconstructor(readonly shop: Shop) {}\n\tonInit() { Dependency<Shop>().sell(1); }\n}",
	"export const isItem = Flamework.createGuard<Item>();\nexport default Flamework.createGuard<Kind>();",
];

/** The files of the program of `seed`. */
export function met(seed) {
	const next = random(seed * 101 + 5);
	const pick = list => list[Math.floor(next() * list.length)];
	const chance = x => next() < x;
	const type = () => pick(TYPES);
	const extra = [
		...Array.from({ length: 4 }, () => pick([`use(Flamework.createGuard<${type()}>());`, `if (Flamework.createGuard<${type()}>()(p)) use(1);`, `const gN = Flamework.createGuard<${type()}>(); use(gN(p++));`, `use(xs.filter(Flamework.createGuard<number>()));`, `fns.push(() => Flamework.createGuard<${type()}>());`])),
		...Array.from({ length: 3 }, () => pick([`use(Flamework.id<${pick(["Item", "OnStart", "Shop", "Bank"])}>());`, `use({ [Flamework.id<Item>()]: p });`, `use(\`\${Flamework.id<Shop>()}\${p++}\`);`])),
		"const dN = Dependency<Shop>(); use(dN.sell(p++));", "use(Dependency<Bank>().shop.price);", "Dependency<Shop>().price += p;", "Dependency<Shop>().price++;", "fns.push(() => Dependency<Shop>().sell(1));", "const { price: prN, ...restN } = Dependency<Shop>(); use(prN, restN);", "use(opt ?? Dependency<Shop>(), p++);",
		"if (Flamework.implements<OnStart>(rec())) use(2);", "use(rec() !== undefined && Flamework.implements<OnInit>(rec()));", "use(isItem(p), isKind(p));", "use(Fixed.B, Listed.A);", `use(Modding.inspect<{ id: Modding.Generic<Item, "id">; l: Modding.Caller<"line"> }>());`, `use(Modding.inspect<Modding.Generic<${type()}, "guard">>());`,
	];
	const m = new Maker(seed * 7 + 1, extra);
	const plain = { mode: {}, loop: false, leaves: false, returns: false, deep: 2 };
	const body = (at = {}) => m.body({ ...plain, ...at }).replace(/\ba\b/g, "p");
	const parts = [];
	const member = i => {
		const text = m.member(i, "");
		if (/^static mk|^th/.test(text)) return "";
		const mark = /^@dec\(p\+\+\)/.test(text) ? "@OnField() " : "@OnMethod() ";
		return text.replace(/^@dec\((p\+\+|\d+)\) /, mark).replace(/@dec\(\d+\) /g, "");
	};
	if (chance(0.8)) {
		const params = pick(["", "private shop: Shop", "readonly shop: Shop, private readonly bank: Bank", "shop: Shop"]);
		const heir = chance(0.3);
		if (heir) parts.push("abstract class Based { made = p++; constructor(protected readonly up: Shop) {} go() { return this.made; } }");
		parts.push(`${pick(["@Service()", "@Controller()", "@Service({ loadOrder: 3 })", "/** Said. */\n@Plain()\n@Service()"])}\n${pick(["", "export ", "export "])}class Made ${heir ? "extends Based " : ""}implements OnStart, OnTick {
${heir || params ? `constructor(${heir ? "shop: Shop" : params}) { ${heir ? "super(shop);" : ""} ${body()} }` : ""}
${Array.from({ length: Math.floor(next() * 3) }, (_, i) => member(i)).join("\n")}
${pick(["", "async "])}onStart() { ${body()} }
onTick(dt: number) { ${body()} }
}`);
	}
	if (chance(0.7)) {
		const members = Array.from({ length: Math.floor(next() * 2) }, (_, i) => member(i + 5)).join("\n");
		m.extra = [...extra, "its.attributes.n += p;", "its.attributes.n++;", "use(its.attributes.n--);", "use((its.attributes.n = p++));", "its.attributes[\"n\"] = 2;", "its.attributes.o ??= \"x\";", "delete its.attributes.o;", "use(its.attributes.n > 1 ? its.attributes.o : p);", "fns.push(() => (its.attributes.n = p));", "its.instance.Name = str;", "const { n: atN } = its.attributes; use(atN);", "its.attributes.n = its.attributes.n = 1;"];
		parts.push(`interface Attributes { n: number; o?: string }
@Component({ ${pick(["", "tag: \"T\"", "tag: \"T\", defaults: { n: 1 }", "defaults: { n: 2 }"])} })
${pick(["", "export "])}class Placed extends BaseComponent<Attributes, ${pick(["Part", "Model & { Head: Part }", "Instance"])}> implements OnStart {
${members}
${pick(["", "async "])}onStart() { const its = this; ${body()} ${body()} }
${pick(["", "destroy() { this.attributes.n -= 1; super.destroy(); }"])}
}`);
		m.extra = extra;
	}
	if (chance(0.3)) parts.push(`const Events = Networking.createEvent<{ hit(x: number, y?: Item): void }, { show(x: Kind): void }>();\nconst sending = Events.createServer({});\nsending.hit.connect((player, x) => { ${body()} use(player, x); });`);
	parts.push("Flamework.ignite();");
	const top = `import { Controller, Dependency, Flamework, Modding, OnInit, OnStart, OnTick, Service } from "@flamework/core";
import { BaseComponent, Component } from "@flamework/components";
import { Networking } from "@flamework/networking";
import isKind, { Bank, Fixed, isItem, Item, Kind, Listed, Shop, Wrapped } from "./lib";
const Plain = Modding.createDecorator<[]>("Class", () => {});
const OnMethod = Modding.createDecorator<[]>("Method", () => {});
const OnField = Modding.createDecorator<[]>("Property", () => {});
void Networking, void Controller, void Component, void Service;
`;
	// `meeting` has the statements that all share.
	const main = meeting(seed, { extra, parts: 1 + (seed % 2), exports: false, top });
	return { main: `${main.text}${parts.join("\n")}\n`, lib: `${LIB.join("\n")}\n` };
}
