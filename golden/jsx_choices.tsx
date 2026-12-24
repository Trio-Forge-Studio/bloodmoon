// Elements whose tag is one of several components: classes, functions, names and generic ones.
declare namespace React {
	interface Element {
		readonly kind: string;
	}
	class Component<P, S = {}> {
		constructor(props: P);
		readonly props: P;
		state: S;
		render(): Element | undefined;
	}
	type ComponentType<P> = ((props: P) => Element) | (new (props: P) => Component<P, any>);
	function createElement(tag: unknown, props?: unknown, ...children: Array<unknown>): Element;
	namespace JSX {
		type Element = React.Element;
		type ElementType = "box" | "text" | ((props: any) => Element | undefined) | (new (props: any) => Component<any, any>);
		interface ElementClass {
			render(): Element | undefined;
		}
		interface ElementAttributesProperty {
			props: {};
		}
		interface ElementChildrenAttribute {
			children: {};
		}
		interface IntrinsicAttributes {
			key?: string;
		}
		interface IntrinsicElements {
			box: { size?: number; children?: unknown };
			text: { size?: number; label?: string };
		}
	}
}
declare class Wide extends React.Component<{ title: string }> {}
declare class Tall extends React.Component<{ title: string; depth?: number }> {}
declare class Chooser<T> extends React.Component<{ items: Array<T>; pick: (item: T) => void }> {}
declare class Lister<T> extends React.Component<{ items: Array<T>; pick: (item: T) => void; more?: T }> {}
declare const Small: (props: { title: string; children?: unknown }) => React.Element;
declare const Both: { (props: { title: string }): React.Element; (props: { depth: number }): React.Element };
declare const wide: boolean;

const Frame = wide ? Wide : Tall;
export const frame = <Frame title="frame" key="f" />;

const Mixed = wide ? Wide : Small;
export const mixed = <Mixed title="mixed" />;

const Many = wide ? Chooser : Lister;
export const many = <Many items={[1, 2]} pick={(item) => print(item + 1)} />;

const Named = wide ? "box" : "text";
export const named = <Named size={2} />;

const Any = wide ? "box" : Wide;
export const any = <Any size={2} title="any" />;

const Over = wide ? Both : Small;
export const over = <Over title="over" />;

export function show<P extends { title: string }>(Shown: React.ComponentType<P>, props: P) {
	return <Shown {...props} />;
}

export function made<T extends React.ComponentType<{ title: string }>>(Made: T) {
	return <Made title="made" />;
}

export function either<T extends typeof Wide | typeof Tall>(tags: { Made: T }) {
	return (
		<box size={1}>
			<tags.Made title="one" />
			{[1, 2].map((n) => (
				<tags.Made title={`${n}`} key={`${n}`} />
			))}
		</box>
	);
}

export function open(Tag: Callback) {
	return <Tag anything={1} />;
}
