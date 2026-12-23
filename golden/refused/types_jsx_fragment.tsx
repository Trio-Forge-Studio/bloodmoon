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
print(<></>); // differs: the message or its place
print(<>{}</>); // differs: the message or its place
print(<>text</>); // differs: the message or its place
print(<><frame /></>); // differs: the message or its place
print(<>{count}text</>); // differs: the message or its place
print(<>{count}{missing}</>);
print(<frame><></></frame>); // differs: the message or its place
