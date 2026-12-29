/// <reference path="inner.d.ts" />
export = Ui;
export as namespace Ui;
declare namespace Ui {
	interface Node {
		kind: string;
	}
	type Ref<T> = { value: T } | ((held: T) => void);
	const Children: unique symbol;
	function make(tag: unknown, props?: object, ...children: Array<unknown>): Node;
}
declare global {
	namespace JSX {
		type Element = Ui.Node;
		interface ElementChildrenAttribute {
			[Ui.Children]: {};
		}
		interface IntrinsicElements {
			frame: UiProps<{ size: number }>;
		}
	}
}
