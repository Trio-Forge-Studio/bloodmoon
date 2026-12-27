type Child = undefined | boolean | React.Element | ReadonlyArray<Child>;
interface FrameProps {
	size?: number;
	wide?: boolean;
	children?: Child;
}
interface ImageProps {
	size?: number;
	image?: string;
	children?: Child;
}
declare namespace React {
	interface Element {
		readonly kind: string;
	}
	interface Component<P = {}, S = {}, More = unknown> {
		readonly more?: More;
	}
	class Component<P, S> {
		constructor(props: P);
		constructor(props: P, context: unknown);
		readonly props: P & { children?: Child };
		state: S;
		render(): Child;
	}
	function createElement(tag: unknown, props?: object, ...children: Array<unknown>): Element;
	const Fragment: (props: { children?: Child }) => Element;
	namespace JSX {
		type Element = React.Element;
		interface ElementClass {
			render(): Child;
		}
		interface ElementAttributesProperty {
			props: {};
		}
		interface ElementChildrenAttribute {
			children: {};
		}
		interface IntrinsicAttributes {
			key?: string | number;
			children?: Child;
		}
		interface IntrinsicElements {
			frame: FrameProps;
			image: ImageProps;
		}
	}
}
declare const big: boolean;
declare const Tag: "frame" | "image";
declare const Wrong: "frame" | "none";
declare const Mixed: "frame" | ((props: { size: number }) => React.Element);
declare const NotOne: "frame" | number;
declare function Two(props: { children: [React.Element, React.Element] }): React.Element;
declare function One(props: { children: React.Element }): React.Element;
declare class Counter extends React.Component<{ start: number }, { count: number }> {}
// ---
print(<Tag size="a" />);
print(<Tag wide />);
print(<Tag nope={1} />);
print(<Wrong size={1} />);
print(<Mixed size="a" />);
print(<Mixed />);
print(<NotOne />);
print(<Two><frame /></Two>);
print(<Two><frame /><frame /></Two>);
print(<Two><frame /><frame /><frame /></Two>);
print(<Two><frame />{1}</Two>);
print(<Two><frame />{{ a: 1 }}</Two>);
print(<One><frame /><frame /></One>);
print(<One>{{ a: 1 }}</One>);
print(<frame>{{ a: 1 }}</frame>);
print(<frame>{1}</frame>);
print(<frame><image />{[1]}</frame>);
print(<>{1}</>);
print(<Counter start={1} />);
print(<Counter />);
print(<Counter start="a" />);
print(<Counter start={1}>{1}</Counter>);
{ class C extends React.Component<{ a: number }> { render() { return this.props.b; } } }
{ class C extends React.Component<{ a: number }> { render() { return 1; } } print(<C a={1} />); }
{ class C extends React.Component<1, 2, 3, 4> {} }
const q: "image" = "image";⏎print(q, <Tag nope={1} />);
const q: "image" = "image";⏎print(q, <Tag size="a" />);
const q: "none" = "none";⏎print(q, <Wrong size={1} />);
