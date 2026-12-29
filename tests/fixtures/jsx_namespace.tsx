declare namespace React {
	interface Element {
		readonly key: string;
	}
	interface Component<P> {
		readonly props: P & { children?: Element };
		render: () => Element;
	}
	interface FrameProps {
		key?: string | number;
		size?: number;
		text?: string;
		event?: { click?: (at: number) => void };
		children?: Element | string | number | boolean | undefined | Array<Element | string | number | boolean | undefined>;
	}
	function createElement(tag: unknown, props?: object, ...children: Array<unknown>): Element;
	const Fragment: (props: { children?: unknown }) => Element;
	namespace JSX {
		interface Element extends React.Element {}
		interface ElementClass {
			render: () => React.Element;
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
		interface IntrinsicClassAttributes<T> {
			ref?: (instance: T) => void;
		}
		interface IntrinsicElements {
			frame: FrameProps;
			textlabel: FrameProps & { bold?: boolean };
		}
	}
}
interface ButtonProps {
	label: string;
	press?: (times: number) => void;
}
declare function Button(props: ButtonProps): React.Element;
declare function Maybe(props: { on: boolean }): React.Element | null;
declare function Panel(props: { title: string; children?: React.Element | Array<React.Element> }): React.Element;
declare function Render(props: { children: (at: number) => React.Element }): React.Element;
declare const Counter: new (props: { from: number }) => React.Component<{ from: number }>;
declare const Either: (new (props: { id: number }) => React.Component<{ id: number }>) | ((props: { id: number }) => React.Element);
declare function Rows(props: { children: Array<number | Array<number>> }): React.Element;
declare const rows: Array<number>;
declare const items: Array<string>;
declare const flag: boolean;
declare let count: number;

export const frame = <frame size={1} text="a" />;
export const event = <frame event={{ click: at => print(at + 1) }} />;
export const nested = (
	<frame key="root">
		<textlabel bold text="hi" />
		text {count}
		{flag && <frame />}
		{flag ? <frame size={2} /> : undefined}
	</frame>
);
export const listed = <frame>{items.map((item, i) => <textlabel key={i} text={item} />)}</frame>;
export const spread = <Rows>{count}{...rows}</Rows>;
export const button = <Button key={1} label="go" press={times => print(times * 2)} />;
export const maybe = <Maybe on />;
export const panel = (
	<Panel title="t">
		<Button label="a" />
		<Button label="b" />
	</Panel>
);
export const render = <Render>{at => <frame size={at + 1} />}</Render>;
export const counter = <Counter key="c" from={1} ref={it => print(it.props.from)} />;
export const either = <Either id={1} />;
export const fragment = (
	<>
		<frame />
		{count++}
		{count}
	</>
);
export const key = (<frame />).key;
const Tag = "frame";
export const named = <Tag size={1} />;
export function wrap(inside: React.JSX.Element) {
	return <frame>{inside}</frame>;
}
