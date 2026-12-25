// What attributes and children are asked to be: by the member of a union that they fit, by the
// default of a type parameter, and by names that follow a pattern.
declare namespace Kit {
	interface Node<P> {
		readonly kind: string;
		readonly props: P;
	}
	interface Keyed {
		key?: string;
	}
	type Part<P> = (props: P) => Node<unknown>;
}
declare namespace React {
	function createElement(tag: unknown, props?: unknown, ...children: Array<unknown>): JSX.Element;
	namespace JSX {
		import Lib = Kit;
		interface Element extends Lib.Node<unknown> {}
		interface IntrinsicAttributes extends Lib.Keyed {}
		interface ElementChildrenAttribute {
			children: {};
		}
		interface IntrinsicElements {
			box: { size?: number; children?: unknown };
			[name: `row${string}`]: { size: number };
			[name: `rowwide${string}`]: { size: number; wide?: true };
		}
	}
}

type Entry = { numeric?: false; read: (text: string) => void } | { numeric: true; read: (value: number) => void };
declare function Input(props: Entry): React.JSX.Element;
export const plain = <Input read={(text) => print(text.upper())} />;
export const numeric = <Input numeric read={(value) => print(value + 1)} />;
export const off = <Input numeric={false} read={(text) => print(text.upper())} />;
export const missing = <Input numeric={undefined} read={(text) => print(text.upper())} />;

type Child = { numeric?: false; children: (text: string) => void } | { numeric: true; children: (value: number) => void };
declare function Reader(props: Child): React.JSX.Element;
export const inside = <Reader>{(text) => print(text.upper())}</Reader>;
export const insideNumeric = <Reader numeric>{(value) => print(value + 1)}</Reader>;

interface Held<T> {
	data: T;
}
interface Shown<T> extends Held<T> {
	show: (item: T) => string;
}
declare function Holder<T>(props: Held<string> | Shown<T>): React.JSX.Element;
export const held = <Holder data="1" key="h" />;
export const shown = <Holder data="1" show={(item) => item + "!"} />;
export const shownNumber = <Holder data={2} show={(item) => `${item + 1}`} />;

interface Presses {
	button: { onPress?: (at: number) => void; label?: string };
	link: { onPress?: (where: string) => void };
}
declare function Press<T extends keyof Presses = "button">(props: Presses[T] & { children?: unknown }): React.JSX.Element;
export const press = <Press onPress={(at) => print(at + 1)} />;

interface Named {
	title: string;
	[name: string]: string;
}
declare function Label(props: Named): React.JSX.Element;
export const label = <Label title="a" data-size={3} />;

export const rows = <rowan size={1} />;
export const wide = <rowwidest size={1} wide />;
export const part: Kit.Part<{}> = () => <box size={1} />;
export const kind = (<box />).kind;
