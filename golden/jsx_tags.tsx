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

const Tag = big ? "frame" : "image";
export const either = <Tag size={1} />;
const Mixed = big ? "frame" : (props: { size: number }) => <image size={props.size} />;
export const mixed = <Mixed size={2} />;

function Two({ children }: { children: [React.Element, React.Element] }) {
	return <frame>{children[1]}</frame>;
}
export const two = (
	<Two>
		<frame />
		<image />
	</Two>
);

class Counter extends React.Component<{ start: number }, { count: number }> {
	state = { count: this.props.start };
	render() {
		return <frame size={this.state.count}>{this.props.children}</frame>;
	}
}
class Plain extends React.Component {
	render() {
		return undefined;
	}
}
export const counter = <Counter start={3}><Plain key="a" /></Counter>;
export { Counter, Plain, Two };
