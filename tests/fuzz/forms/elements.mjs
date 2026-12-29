// Every form of an element, its attributes and its children.
export const ext = ".tsx";

const HEAD = "declare function use(...xs: unknown[]): any; declare namespace React { function createElement(...p: unknown[]): JSX.Element; const Fragment: unique symbol; } declare const c: boolean; declare let n: number; declare const xs: number[]; declare const p1: { a: number }; declare const p2: { a: number } | undefined; declare function Box(p: any): JSX.Element; declare const ui: { Box: typeof Box; in: { Box: typeof Box } }; declare const els: JSX.Element[]; declare const el: JSX.Element | undefined; declare function pair(): LuaTuple<[number, number]>; class K { static T = Box; }";

const TAGS = ["Box", "ui.Box", "ui.in.Box", "frame", "K.T", "a-b"];
const ATTRIBUTES = {
	"none": "", "one": "a={1}", "text": "a=\"b\"", "text with a break": "a=\"b\n\tc\"", "text with signs": "a=\"&lt;&amp;\\n\"", "true": "a", "a step": "a={n++}", "two steps": "a={n++} b={n++}", "a name and a step": "a={n} b={n++}", "a spread": "{...p1}", "a spread that may be nothing": "{...p2}", "a spread first": "{...p1} a={1}", "a spread last": "a={1} {...p1}", "a spread between": "a={1} {...p1} b={n++}", "two spreads": "{...p1} {...p2}", "a spread of a call": "{...use()}", "a spread of a literal": "{...{ a: n++ }}",
	"a dash": "a-b={1}", "a keyword of Luau": "end={1}", "an element": "a={<Box />}", "an element without braces": "a=<Box />", "a function": "a={() => n}", "key": "key=\"k\"", "key with a step": "key={n++} a={1}", "Event": "Event={{ A: () => n }}", "ref": "ref={use()}", "several values": "a={pair()}", "a conditional": "a={c ? n++ : 1}", "and": "a={c && n++}", "children": "children={1}", "a comment": "/* z */ a={1} // y\n", "a colon": "a:b={1}", "undefined": "a={undefined}",
};
/** What `null` stands for closes itself. */
const CHILDREN = {
	"closed": null, "none": "", "text": "abc", "spaces": "  ", "a break": "\n", "text and breaks": "\n\ta\n\tb  c\n", "signs": "&lt;a&nbsp;&#65;&#x42;&no;", "quotes": "\"a\" 'b' \\n", "a value": "{n}", "a step": "{n++}", "two steps": "{n}{n++}", "text and a value": "a {n} b", "an element": "<Box />", "elements": "<Box /><Box a={n++} />", "elements on lines": "\n\t<Box />\n\t{n}\n", "an array": "{els}", "a map": "{xs.map(x => <Box a={x} />)}", "a conditional": "{c ? <Box /> : undefined}", "and": "{c && <Box />}", "and with a step": "{c && n++}",
	"nothing": "{}", "a comment": "{/* a */}", "a comment and a value": "{/* a */ n}", "a spread": "{...els}", "a spread and another": "{...els}<Box />", "a fragment": "<><Box /></>", "undefined": "{undefined}", "true": "{true}", "text in braces": "{\"a\"}", "a function": "{() => n}", "maybe an element": "{el}", "several values": "{pair()}", "deep": "<Box><Box>{n++}</Box></Box>", "a template": "{`a${n++}`}",
};
const PLACES = {
	"const": "const r = $; use(r);", "argument": "use($, n++);", "argument after": "use(n, $);", "statement": "$;", "return": "function F() { return $; } use(F);", "return in parentheses": "function F() { return (\n\t$\n); } use(F);", "arrow": "const F = () => $; use(F);", "exported": "export const r = $;", "default": "export default $;", "method": "class D { render() { return $; } } use(D);", "conditional": "use(c ? $ : $);", "and": "use(c && $);", "in an array": "use([$, $]);", "in an object": "use({ a: $ });", "field": "class D { a = $; static b = $; } use(D);", "with a type": "use($ as unknown);", "a property of it": "use(($ as any).a);", "in a loop": "for (const x of xs) use($);",
};
const OTHERS = {
	"a tag that is assigned": "let T = Box; T = Box; use(<T />);", "a tag of a parameter": "function f(T: typeof Box) { return <T a={n++} />; } use(f);", "a tag of this": "class D { T = Box; r() { return <this.T />; } } use(D);", "a tag that is hoisted": "function f() { return <T />; } const T = Box; use(f);", "a tag of an exported let": "export let T = Box; T = Box; use(<T />);", "a tag of a namespace": "namespace N { export const T = Box; export let U = Box; U = Box; } use(<N.T />, <N.U />);", "a tag with types": "function G<Q>(p: { a: Q }) { return <Box />; } use(<G<number> a={1} />);", "a generator": "function* f() { yield <Box a={yield 1} />; } use(f);", "async": "async function f() { return <Box a={await use()} />; } use(f);",
};

export function* cases() {
	const make = (tag, attributes, children) => (children === null ? `<${tag}${attributes && ` ${attributes}`} />` : `<${tag}${attributes && ` ${attributes}`}>${children}</${tag}>`);
	for (const [a, attributes] of Object.entries(ATTRIBUTES)) for (const [b, children] of Object.entries(CHILDREN)) yield [`<Box> with ${a}; ${b}`, `${HEAD}\nconst r = ${make("Box", attributes, children)}; use(r); export {};`];
	for (const tag of TAGS) for (const a of ["none", "one", "a step", "a spread"]) for (const b of ["closed", "text", "a step", "an element"]) for (const [where, place] of Object.entries(PLACES)) yield [`<${tag}> with ${a}; ${b}; ${where}`, `${HEAD}\n${place.replaceAll("$", () => make(tag, ATTRIBUTES[a], CHILDREN[b]))} export {};`];
	for (const [b, children] of Object.entries(CHILDREN)) if (children !== null) for (const [where, place] of Object.entries(PLACES)) yield [`<>; ${b}; ${where}`, `${HEAD}\n${place.replaceAll("$", () => `<>${children}</>`)} export {};`];
	for (const [name, text] of Object.entries(OTHERS)) yield [name, `${HEAD}\n${text} export {};`];
}
