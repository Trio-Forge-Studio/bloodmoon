declare namespace React {
	interface Element {
		readonly key: string;
	}
	function createElement(tag: unknown, props?: object, ...children: Array<unknown>): Element;
	const Fragment: (props: { children?: unknown }) => Element;
	namespace JSX {
		interface Element extends React.Element {}
		interface ElementClass {
			render(): React.Element | undefined;
		}
		interface ElementAttributesProperty {
			props: {};
		}
		interface ElementChildrenAttribute {
			children: {};
		}
		interface IntrinsicAttributes {
			key?: string | number;
		}
		interface IntrinsicElements {
			frame: { size?: number; children?: unknown };
		}
	}
}

interface Props {
	size: number;
	title?: string;
}
class Base<P> {
	constructor(public readonly props: P) {}
	render(): React.Element | undefined {
		return undefined;
	}
}
class Counter extends Base<Props> {
	private count = 0;
	render() {
		return <frame size={this.props.size + this.count}>{this.row()}</frame>;
	}
	row() {
		return <Counter key="next" {...this.props} size={this.count++} />;
	}
}
class Generic<T extends defined> extends Base<{ item: T; show: (item: T) => React.Element }> {
	render() {
		const { item, show } = this.props;
		return <>{show(item)}</>;
	}
}
export const counter = <Counter size={1} title="a" />;
export const generic = <Generic item={1} show={n => <frame size={n + 1} />} />;
export const parts = { Counter, Generic };
export const member = <parts.Counter size={2} />;
export function App({ size, title = "none" }: Props) {
	return <Counter size={size} title={title} />;
}
export const Arrow = (props: Props) => <App {...props} />;
