// A tag of several names, of which the later was made first.
export {};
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
declare const Tag: "frame" | "image";
declare const Wrong: "frame" | "none";
// ---
const q: "image" = "image";⏎print(q, <Tag nope={1} />);
const q: "image" = "image";⏎print(q, <Tag size="a" />);
const q: "none" = "none";⏎print(q, <Wrong size={1} />);
