// Tags of elements: names that follow a pattern, elements left open, what is said once, and
// what a component makes when it takes none of the attributes.
declare namespace React {
	interface Element {
		readonly kind: string;
	}
	function createElement(tag: unknown, props?: unknown, ...children: Array<unknown>): Element;
}
// ---
declare namespace React { namespace JSX { interface IntrinsicElements { [name: `row${string}`]: { size: number }; [name: `rowwide${string}`]: { size: 1 } } } }⏎print(<rowan size={2} />, <rowan size="a" />);
declare namespace React { namespace JSX { interface IntrinsicElements { [name: `row${string}`]: { size: number }; [name: `rowwide${string}`]: { size: 1 } } } }⏎print(<rowwidest size={1} />, <rowwidest size={2} />);
declare namespace React { namespace JSX { interface IntrinsicElements { [name: `row${string}`]: { size: number } } } }⏎print(<column size={1}></column>);
declare namespace React { namespace JSX { interface IntrinsicElements { [name: `row${string}`]: { size: number } } } }⏎const tag = "rowan";⏎const Tag: "rowan" = tag;⏎print(<Tag size={1} />);
print(<box<string> />);
print(<box<string,> size={1}></box>);
const left = <box>;
const left = <box><row></column>;
const left = <box><row></box>;
const left = <box><row />;
const left = <box><row></row>;
print(<box.part></box>);
print(<box><row a="</box>" /></box>);
declare const Up: () => React.Element;⏎print(<Up:name></Up:name>);
print(<box size={} other={} />);
print(<box size size size={} />);
print(<box size={} size />, <box other={} />);
print(<box size={} />;
declare namespace React { namespace JSX { interface ElementAttributesProperty { first: 1; second: 2 } } }⏎declare class Klass {}⏎print(<Klass />);
declare namespace React { namespace JSX { interface ElementChildrenAttribute { first: 1; second: 2 } interface IntrinsicElements { box: {} } } }⏎print(<box />);
declare namespace React { namespace JSX { interface Element { kind: string } } }⏎interface Two { (props: string): { a: 1 }; (props: number): { b: 2 } }⏎declare const Two: Two;⏎print(<Two />);
declare namespace React { namespace JSX { interface Element { kind: string } } }⏎interface Two { (props: { a: 1 }): { a: 1 }; (props: { a: 2 }): React.Element }⏎declare const Two: Two;⏎print(<Two a={3} />);
declare namespace React { namespace JSX { interface Element { kind: string } } }⏎interface Two { (props: { a: 1 }): React.Element; <T>(props: { a: T; b: 1 }): { b: 2 } }⏎declare const Two: Two;⏎print(<Two a={3} />);
declare namespace React { namespace JSX { interface Element { kind: string } } }⏎interface Two { (): React.Element; <T>(props: { a: T; b: 1 }): { b: 2 } }⏎declare const Two: Two;⏎print(<Two a={3} />);
declare namespace React { namespace JSX { type ElementType = (props: any) => React.Element } }⏎interface Two { (props: string): { a: 1 }; (props: number): { b: 2 } }⏎declare const Two: Two;⏎print(<Two />);
declare namespace React { namespace JSX { interface ElementClass { more: 1 } } }⏎interface Two { new (props: string): { more: 2 }; new (props: number): { more: 1 } }⏎declare const Two: Two;⏎print(<Two />);
declare namespace React { namespace JSX { interface IntrinsicClassAttributes<T> { ref: T } } }⏎declare class Klass { a: 1 }⏎print(<Klass />, <Klass ref={1} />);
declare namespace React { namespace JSX { type IntrinsicClassAttributes<T> = { ref: T } } }⏎declare class Klass { a: 1 }⏎print(<Klass />, <Klass ref={1} />);
interface Held<T> { ref: T }⏎declare namespace React { namespace JSX { type IntrinsicClassAttributes<U> = Held<U> } }⏎declare class Klass { a: 1 }⏎print(<Klass />, <Klass ref={1} />);
declare namespace React { namespace JSX { interface ElementAttributesProperty { props: {} } interface IntrinsicClassAttributes<T> { ref: T } } }⏎declare class Klass { a: 1 }⏎print(<Klass />, <Klass ref={1} />);
declare namespace React { namespace JSX { interface IntrinsicElements { box: { "part:size": number } } } }⏎print(<box part-size={1} partsize={1} />);
declare namespace React { namespace JSX { interface IntrinsicElements { box: { partSize: number } } } }⏎print(<box partsize={1} />);
declare function Two<A extends { a: string }, B = {}>(props: A & B): React.Element;⏎print(<Two<{ a: number }> a={1} />);
declare function Two<A extends { a: string }, B = {}>(props: A & B): React.Element;⏎print(<Two<{ a: string }, { b: 1 }, 3> a="a" b={2} />);
declare function Two<A extends { a: string }, B>(props: A & B): React.Element;⏎print(<Two<{ a: string }> a={missing} b={(x) => x} />);
declare function Two<A, B>(props: { on: (a: A) => B }): React.Element;⏎print(<Two<string> on={(a) => { const n: boolean = a; return n; }} />);
declare class Two<A extends { a: string }, B = {}> { a: A }⏎print(<Two<{ a: number }, 1> />);
print(<\u0062ox></box>, <\u{62}ox-a />, <box-\u0061 />);
const kit = { part: () => 1 };⏎print(<kit.\u0070art />, <kit.part \u0061 a-\u0062={1} c:\u0061="" />);
print(<box></b\u006fx>);
declare function Two<A extends { a: string }, B>(props: A & B): React.Element;⏎print(<Two<{ a: string }> a={missing} b={(x) => x}></Two>);
declare function Two<A extends { a: string }, B>(props: A & B): React.Element;⏎print(<Two<{ a: string } /* , */ , > a={missing} b={(x) => x}>{lost}</Two>);
declare function Two<A extends { a: string }, B = {}>(props: A & B): React.Element;⏎print(<Two<{ a: number }> a={missing} b={(x) => x} />);
declare function Two<A extends { a: string }, B = {}>(props: A & B): React.Element;⏎print(<Two<{ a: number }> a={missing} b={(x) => x}>{lost}</Two>);
declare function Two<A extends { a: string }, B = {}>(props: A & B): React.Element;⏎print(<Two<Lost> a={missing} />);
const kit = { part: (props: {}) => 1 };⏎print(<kit.part></kit.part>, <kit.other></kit.other>);
