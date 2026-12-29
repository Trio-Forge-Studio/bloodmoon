// The children of an element: which of them is wrong, and what is said of it.
declare namespace React {
	interface Element {
		readonly kind: string;
	}
	interface Class<P> {
		readonly props: P;
		render(): Element | undefined;
	}
	function createElement(tag: unknown, props?: unknown, ...children: Array<unknown>): Element;
	namespace JSX {
		type Element = React.Element;
		interface ElementClass extends React.Class<unknown> {}
		interface ElementAttributesProperty {
			props: unknown;
		}
		interface ElementChildrenAttribute {
			children: {};
		}
		interface IntrinsicElements {
			box: { size?: number; children?: React.Element };
			row: { size?: number; children?: Array<React.Element> };
		}
	}
}
type Child = React.Element | Array<React.Element> | Map<string, React.Element> | boolean | undefined;
declare function One(props: { size?: number; children?: React.Element }): React.Element;
declare function Many(props: { size?: number; children?: Array<React.Element> }): React.Element;
declare function Any(props: { size?: number; children?: Child }): React.Element;
declare function Both(props: { size?: number } & { children?: Child & React.Element }): React.Element;
declare function Pair(props: { children: [React.Element, number] }): React.Element;
declare function Call(props: { children: (n: number) => string }): React.Element;
declare function Bare(props: { size?: number }): React.Element;
declare const list: Array<React.Element>;
declare function In<T>(): (props: { children?: T }) => React.Element;
declare function Of<T>(): (props: { children: T }) => React.Element;
type Node = React.Element;
declare const node: Node;
// ---
print(<One>{list}</One>);
print(<One>{1}</One>);
print(<One>text</One>);
print(<One><box />{list}</One>);
print(<One><box /><box /></One>);
print(<Many><box /></Many>);
print(<Many>{list}</Many>);
print(<Many><box />{list}</Many>);
print(<Many><box />{list.map((e) => <row>{e}</row>)}</Many>);
print(<Many><box />text</Many>);
print(<Many>{1}{"a"}</Many>);
print(<Any><box />{list}</Any>); // differs: TypeScript 7.1.2 takes an iterable for a list of children
print(<Any>{1}</Any>);
print(<Any>{1}{list}</Any>); // differs: TypeScript 7.1.2 takes an iterable for a list of children
print(<Both><box />{list}</Both>); // differs: TypeScript 7.1.2 takes an iterable for a list of children
print(<Both>{list}</Both>); // wording: the members of a union that an intersection makes are written out
print(<Both><box />{list.map((e) => e)}</Both>); // differs: TypeScript 7.1.2 takes an iterable for a list of children
print(<Both size="a"><box />{list}</Both>); // differs: TypeScript 7.1.2 takes an iterable for a list of children
print(<Pair><box />{"a"}</Pair>);
print(<Pair><box />{1}</Pair>);
print(<Call>{(n) => n}</Call>);
print(<Call>{(n: string) => n}</Call>);
print(<Bare><box /></Bare>);
print(<Bare><box />{list}</Bare>);
print(<box>{1}</box>);
print(<box>{1}{2}</box>);
print(<row><box />{list}</row>);
print(<row><box />{/* none */}{1}</row>);
print(<Any size="a"><box />{1}</Any>); // wording: TypeScript 7.1.2 takes an iterable for a list of children
print(<One size={1}>{{ kind: 1 }}</One>);
print(<One>{{ kind: "a", more: 1 }}</One>);
print(<Many><box />{{ kind: 1 }}</Many>);
print(<><box />{1}</>);
class Panel implements React.Class<{ children?: Child }> { props = undefined!; render() { return <box />; } } print(<Panel>{1}</Panel>);
const C = In<Map<string, Node>>(); print(<C>{node}{1}</C>); // differs: TypeScript 7.1.2 takes an iterable for a list of children
const C = In<Map<string, Node>>(); print(<C>{node}</C>);
const C = In<Set<Node>>(); print(<C>{node}{1}</C>); // differs: TypeScript 7.1.2 takes an iterable for a list of children
const C = In<Set<Node>>(); print(<C>{node}{node}</C>); // differs: TypeScript 7.1.2 takes an iterable for a list of children
const C = In<Set<Node>>(); print(<C>{node}</C>);
const C = In<Set<Node> | Node>(); print(<C>{1}</C>);
const C = In<Set<Node> | Node>(); print(<C>{node}{1}</C>); // differs: TypeScript 7.1.2 takes an iterable for a list of children
const C = In<Set<Node> | Array<number>>(); print(<C>{node}{"a"}</C>); // differs: TypeScript 7.1.2 takes an iterable for a list of children
const C = In<ReadonlySet<Node>>(); print(<C>text{1}</C>); // differs: TypeScript 7.1.2 takes an iterable for a list of children
const C = In<string>(); print(<C>{1}</C>);
const C = In<string>(); print(<C>a{1}</C>); // differs: TypeScript 7.1.2 takes an iterable for a list of children
const C = In<string>(); print(<C>{"a"}{"b"}</C>); // differs: TypeScript 7.1.2 takes an iterable for a list of children
const C = In<string | Array<Node>>(); print(<C>{"a"}{node}</C>); // differs: TypeScript 7.1.2 takes an iterable for a list of children
const C = In<string | Array<Node>>(); print(<C>{"a"}{1}</C>); // differs: TypeScript 7.1.2 takes an iterable for a list of children
const C = In<string | number>(); print(<C>{node}</C>);
const C = In<string | number>(); print(<C>{node}{1}</C>); // differs: TypeScript 7.1.2 takes an iterable for a list of children
const C = In<Generator<Node>>(); print(<C>{node}{1}</C>); // differs: TypeScript 7.1.2 takes an iterable for a list of children
const C = In<Iterable<Node>>(); print(<C>{node}{1}</C>); // differs: TypeScript 7.1.2 takes an iterable for a list of children
const C = In<IterableFunction<Node>>(); print(<C>{node}{1}</C>); // differs: TypeScript 7.1.2 takes an iterable for a list of children
const C = In<[Node, Node] | Set<number>>(); print(<C>{node}{"a"}{"b"}</C>); // wording: TypeScript 7.1.2 takes an iterable for a list of children
const C = In<[Node, Node] | [Node]>(); print(<C>{node}{"a"}</C>);
const C = In<Array<Node> & { more: 1 }>(); print(<C>{node}{1}</C>);
const C = In<Set<Node> & { more: 1 }>(); print(<C>{node}{1}</C>); // differs: TypeScript 7.1.2 takes an iterable for a list of children
const C = In<Map<string, Node> | ReadonlyMap<string, number>>(); print(<C>{node}{1}</C>); // differs: TypeScript 7.1.2 takes an iterable for a list of children
const C = In<{ kind: string }>(); print(<C>{node}{1}</C>);
const C = In<object>(); print(<C>{node}{1}</C>);
const C = In<never>(); print(<C>{node}</C>);
const C = In<"a" | "b">(); print(<C>{"c"}</C>);
const C = In<"a" | "b">(); print(<C>{"a"}{"b"}</C>); // differs: TypeScript 7.1.2 takes an iterable for a list of children
const C = In<Map<string, Node> | undefined>(); print(<C><box />{undefined}</C>); // differs: TypeScript 7.1.2 takes an iterable for a list of children
interface List extends Array<Node> { more: 1 } const C = In<List>(); print(<C>{node}{1}</C>);
class Bag { *[Symbol.iterator](): Generator<Node> { yield node; } } const C = In<Bag>(); print(<C>{node}{1}</C>); // differs: TypeScript 7.1.2 takes an iterable for a list of children
const C = Of<string>(); print(<C>{1}</C>); // differs: TypeScript 7.1.2 takes an iterable for a list of children
const C = Of<string>(); print(<C>text</C>);
const C = Of<string>(); print(<C>{"a"}{"b"}</C>); // differs: TypeScript 7.1.2 takes an iterable for a list of children
const C = Of<Set<Node>>(); print(<C>{node}</C>); // differs: TypeScript 7.1.2 takes an iterable for a list of children
const C = Of<Map<string, Node>>(); print(<C>text</C>); // differs: TypeScript 7.1.2 takes an iterable for a list of children
const C = Of<Set<Node> | Array<Node>>(); print(<C>{node}</C>); // differs: TypeScript 7.1.2 takes an iterable for a list of children
const C = Of<Array<Node>>(); print(<C>{node}</C>);
const C = Of<Array<Node>>(); print(<C>{[node]}</C>);
const C = Of<Set<Node> | number>(); print(<C>{node}</C>);
const C = Of<[Node, Node]>(); print(<C>{node}{node}{node}</C>);
const C = Of<[Node, Node]>(); print(<C>{node}{node}{undefined}</C>);
const C = Of<[Node, Node]>(); print(<C>{node}</C>);
const C = Of<[Node, Node, Node]>(); print(<C>{node}{node}</C>);
const C = Of<[Node, ...Array<number>]>(); print(<C>{node}{1}{"a"}</C>);
const C = Of<[Node, number?]>(); print(<C>{node}{"a"}</C>);
const C = Of<[Node] | [Node, Node, Node]>(); print(<C>{node}{"a"}{"b"}</C>);
const C = Of<Set<Node>>(); print(<C>{node}{/* none */}{1}</C>); // differs: TypeScript 7.1.2 takes an iterable for a list of children
const C = In<"a" | "b">(); print(<C>{"a"}</C>);
const C = In<"a" | "b">(); print(<C>a</C>);
const C = In<"a" | "b">(); const x = "a"; print(<C>{x}</C>);
const C = In<"a" | "b">(); print(<C>{"a" as const}</C>);
const C = In<"a" | "b">(); print(<C>{("a")}</C>);
const C = In<"a" | "b">(); print(<C>{`a`}</C>);
const C = In<1 | 2>(); print(<C>{1}</C>);
const C = In<1 | 2>(); print(<C>{3}</C>);
const C = In<true>(); print(<C>{true}</C>);
const C = In<true>(); print(<C>{false}</C>);
const C = In<boolean>(); print(<C>{true}</C>);
declare const yes: boolean; const C = In<"a" | "b">(); print(<C>{yes ? "a" : "b"}</C>);
declare const yes: boolean; const C = In<"a" | "b">(); print(<C>{yes ? "a" : "c"}</C>);
const C = In<Array<"a" | "b">>(); print(<C>{"a"}{"b"}</C>);
const C = In<["a", 1]>(); print(<C>{"a"}{1}</C>);
const C = In<["a", 1]>(); print(<C>{"a"}{2}</C>);
const C = In<Array<"a" | "b">>(); print(<C>{["a", "b"]}</C>);
const C = In<{ kind: "a" }>(); print(<C>{{ kind: "a" }}</C>);
const C = In<() => "a">(); print(<C>{() => "a"}</C>);
const C = In<[Node, number]>(); print(<C>{node}</C>);
const C = In<Array<Node>>(); print(<C>{node}{yes && node}</C>); declare const yes: boolean;
declare function Gen<T extends string>(props: { children: T; is: (t: T) => void }): React.Element; print(<Gen is={(t) => { const n: number = t; }}>{"a"}</Gen>);
declare function Gen<T>(props: { children: T; is: (t: T) => void }): React.Element; print(<Gen is={(t) => { const n: 5 = t; }}>{"a"}</Gen>);
declare function Gen<T>(props: { children: Array<T>; is: (t: T) => void }): React.Element; print(<Gen is={(t) => { const n: 5 = t; }}>{"a"}{"b"}</Gen>);
const C = Of<[Node] | Array<number>>(); print(<C>{node}{"a"}</C>);
const C = Of<[Node, ...Array<Node>, number]>(); print(<C>{node}{node}{"a"}</C>);
const C = In<Array<Node>>(); print(<C>{/* none */}{1}</C>);
const C = In<Array<Node>>(); print(<C>{node}{/* none */}{node}text</C>);
const C = In<Array<true>>(); print(<C>{true}{false}</C>);
declare const some: true | Node | undefined; const C = In<true | Node>(); print(<C>{some || "none"}</C>);
declare const some: Node | undefined; const C = In<Node>(); print(<C>{some || "none"}</C>);
declare const some: Node | "a"; const C = In<Node>(); print(<C>{some}</C>);
declare const yes: boolean; const C = In<Node>(); print(<C>{yes ? "a" : true}</C>);
declare const yes: boolean; const C = In<true>(); print(<C>{yes ? 1 : false}</C>);
declare const yes: boolean; const C = In<Array<true | Node>>(); print(<C>{node}{yes || "none"}</C>);
