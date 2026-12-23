declare namespace React {
	interface Element {
		readonly kind: string;
	}
	function createElement(tag: unknown, props?: object, ...children: Array<unknown>): Element;
	const Fragment: (props: { children: number | Array<number> }) => string;
	namespace JSX {
		interface Element extends React.Element {}
		interface ElementChildrenAttribute {
			children: {};
		}
		interface IntrinsicAttributes {
			key?: string;
		}
		interface IntrinsicElements {
			frame: { children?: unknown };
		}
	}
}
declare const count: number;
// ---
print(<>{count}</>);
print(<>{count}{1}</>);
print(<></>); // wording: the lines under the message
print(<>{}</>); // wording: the lines under the message
print(<>text</>); // wording: the lines under the message
print(<><frame /></>); // wording: the lines under the message
print(<>{count}text</>); // wording: the lines under the message
print(<>{count}{missing}</>);
print(<frame><></></frame>); // wording: the lines under the message
