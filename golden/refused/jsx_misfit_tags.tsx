// Why something is no tag where `JSX.ElementType` says what is: the lines under TS2786.
declare namespace React {
	interface Element {
		readonly kind: string;
		readonly key?: string;
	}
	interface Class<P> {
		readonly props: P;
		render(): Element | undefined;
	}
	function createElement(tag: unknown, props?: unknown, ...children: Array<unknown>): Element;
	namespace JSX {
		type Element = React.Element;
		interface ElementClass extends React.Class<unknown> {}
		interface ElementAttributesProperty {
			props: unknown;
		}
		type ElementType = "box" | ((props: any) => React.Element | undefined) | (new (props: any) => React.Class<any>);
		interface IntrinsicElements {
			box: { size?: number };
		}
	}
}
// ---
{ const C = undefined! as () => string; print(<C />); }
{ const C = undefined! as () => 1; print(<C />); }
{ const C = undefined! as () => "a"; print(<C />); }
{ const C = undefined! as () => undefined; print(<C />); }
{ const C = undefined! as () => void; print(<C />); }
{ const C = undefined! as () => {}; print(<C />); }
{ const C = undefined! as () => { kind: number }; print(<C />); }
{ const C = undefined! as () => { other: 1 }; print(<C />); }
{ const C = undefined! as () => { kind: string; key: number }; print(<C />); }
{ const C = undefined! as () => React.Element | string; print(<C />); }
{ const C = undefined! as () => React.Element | undefined; print(<C />); }
{ const C = undefined! as () => Array<React.Element>; print(<C />); }
{ const C = undefined! as () => LuaTuple<[React.Element, number]>; print(<C />); }
{ const C = undefined! as () => () => React.Element; print(<C />); }
{ const C = undefined! as () => { readonly key?: string }; print(<C />); }
{ const C = undefined! as () => Partial<React.Element>; print(<C />); }
{ const C = undefined! as () => null; print(<C />); }
{ const C = undefined! as () => never; print(<C />); }
{ const C = undefined! as () => any; print(<C />); }
{ const C = undefined! as () => unknown; print(<C />); }
{ const C = undefined! as () => object; print(<C />); } // wording: as TypeScript 7.1 says it
{ const C = undefined! as () => Promise<React.Element>; print(<C />); }
{ const C = undefined! as new () => { props: {} }; print(<C />); }
{ const C = undefined! as new () => { props: {}; render: number }; print(<C />); }
{ const C = undefined! as new () => { props: {}; render(): number }; print(<C />); }
{ const C = undefined! as new () => { props: {}; render(): { kind: 1 } }; print(<C />); }
{ const C = undefined! as new () => { props: {}; render(x: number): React.Element }; print(<C />); }
{ const C = undefined! as new () => {}; print(<C />); }
{ const C = undefined! as new () => string; print(<C />); }
{ const C = undefined! as (() => string) | (() => React.Element); print(<C />); }
{ const C = undefined! as (() => string) | (new () => { props: {} }); print(<C />); }
{ const C = undefined! as (new () => { props: {} }) | (new () => { props: {}; render: 1 }); print(<C />); } // differs: an element of several classes is not supported yet
{ const C = undefined! as (props: { a: string }) => React.Element; print(<C />); }
{ function C() { return 1; } print(<C />); }
{ function C() { return { kind: 1 }; } print(<C />); }
{ const C = () => "text" as const; print(<C />); }
{ class C { props = {}; render() { return 1; } } print(<C />); }
{ class C { props = {}; render() { return { kind: "a", key: 1 }; } } print(<C />); }
{ class C { props = {}; } print(<C></C>); }
{ function C<T>(props: { a: T }) { return props.a; } print(<C a="x" />); }
{ const N = { C: () => 1 }; print(<N.C />); }
{ const C = "box"; print(<C />); }
{ const C = "other"; print(<C />); }
