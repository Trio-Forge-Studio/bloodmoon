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
// ---
function f() { return el(<frame size="a" />); }
function f() { return el(el(<frame>{names.map(n => <frame size={n} />)}</frame>)); }
function f() { return new Held(<frame other={1} />); }
const f = () => same(<frame size={missing} />);
const f = () => same({ a: <frame size={names} /> });
function f() { const g = () => el(<frame size="a" />); return g(); }
function f(x = el(<frame size="a" />)) { return x; }
class A { made = el(<frame size="a" />); get() { return this.made; } }
const x = <frame>{/* one */}<frame /> text</frame>;
const x = <frame>{/* one */}<frame /> text <frame size={1} /></frame>;
const x = <frame>{/* one */}<frame />{"a"}{/* two */}<frame /></frame>;
const x = <frame>{/* one */}{1}{"a"}</frame>;
const x = <frame><frame /> text {/* one */}</frame>;
const x = <frame>{/* one */} text</frame>;
declare function make<T>(x: T): () => T;⏎function f() { return make(<frame size="a" />)(); }
