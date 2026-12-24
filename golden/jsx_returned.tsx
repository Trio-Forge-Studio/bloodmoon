// An element in what a function returns, whose type is asked for before the element is read.
interface Node { readonly kind: string }
type Child = undefined | Node | ReadonlyArray<Child>;
declare namespace React {
	function createElement(tag: unknown, props?: object, ...children: Array<unknown>): Node;
	const Fragment: string;
	namespace JSX {
		interface Element extends Node {}
		interface ElementChildrenAttribute { children: {} }
		interface IntrinsicElements { frame: { size?: number; children?: Child } }
	}
}
declare function el(node: Node, last?: number): Node;
declare function same<T>(node: T): T;
declare class Held { constructor(node: Node); own: Node }
declare const names: string[];

export function first() { return el(<frame>{names.map(name => <frame size={name.size()} />)}</frame>, 1); }
export function second() { return el(el(<frame size={names.map(n => n.size())[0]} />)); }
export function third() { return new Held(<frame>{names.map(name => el(<frame size={name.size()} />))}</frame>); }
export const fourth = () => same(<frame>{names.map(name => <frame size={name.size()} />)}</frame>);
export const fifth = { get: () => same({ a: <frame>{names.map(name => <frame size={name.size()} />)}</frame> }) };
