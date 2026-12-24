// Elements whose tag is one of several components, or a type parameter that must be one.
declare namespace React {
	interface Element { readonly kind: string; readonly key?: string }
	class Component<P, S = {}> { constructor(props: P); readonly props: P & { children?: unknown }; state: S; render(): Element | undefined; }
	type Render<P> = (props: P) => Element | undefined;
	type ComponentType<P> = Render<P> | (new (props: P) => Component<P, any>);
	function createElement(tag: unknown, props?: unknown, ...children: Array<unknown>): Element;
	namespace JSX {
		type Element = React.Element;
		interface ElementClass { render(): Element | undefined }
		interface ElementAttributesProperty { props: {} }
		interface ElementChildrenAttribute { children: {} }
		interface IntrinsicAttributes { key?: string }
		interface IntrinsicClassAttributes<T> { ref?: (it: T) => void }
		interface IntrinsicElements { box: { size?: number }; text: { size?: number; text: string } }
	}
}
declare class A extends React.Component<{ a: string }> {}
declare class B extends React.Component<{ b: number }> {}
declare class A2 extends React.Component<{ a: string; more?: boolean }> {}
declare class G<T> extends React.Component<{ it: T; on?: (it: T) => void }> {}
declare class H<T> extends React.Component<{ it: T; other?: T }> {}
declare class Two { constructor(props: { a: string }, more: string); readonly props: { a: string }; render(): React.Element }
declare class Bad { readonly props: { a: string }; render(): number }
declare class NoProps { render(): React.Element }
declare const fa: (props: { a: string }) => React.Element;
declare const fb: (props: { b: number }) => React.Element;
declare const fbad: (props: { a: string }) => string;
declare const fg: <T>(props: { it: T; on?: (it: T) => void }) => React.Element;
declare const fh: <U>(props: { it: U; other?: U }) => React.Element;
declare const fo: { (props: { a: string }): React.Element; (props: { b: number }): React.Element };
declare const either: boolean;
declare function choose<X, Y>(x: X, y: Y): X | Y;
// ---
{ const C = choose(A, B); print(<C a="x" b={1} />); }
{ const C = choose(A, B); print(<C a="x" />); }
{ const C = choose(A, B); print(<C b={1} />); }
{ const C = choose(A, B); print(<C a={1} b={1} />); }
{ const C = choose(A, B); print(<C a="x" b={1} c />); }
{ const C = choose(A, B); print(<C a="x" b={1} key="k" ref={(it) => { const n: never = it; }} />); }
{ const C = choose(A, A2); print(<C a="x" />); }
{ const C = choose(A, A2); print(<C a="x" more />); }
{ const C = choose(A, fa); print(<C a="x" />); }
{ const C = choose(A, fa); print(<C />); }
{ const C = choose(A, fa); print(<C a={1} />); }
{ const C = choose(A, fb); print(<C a="x" b={1} />); }
{ const C = choose(A, fb); print(<C a="x" />); }
{ const C = choose(A, fbad); print(<C a="x" />); }
{ const C = choose(Bad, fa); print(<C a="x" />); }
{ const C = choose(Bad, A); print(<C a="x" />); }
{ const C = choose(NoProps, A); print(<C a="x" />); }
{ const C = choose(NoProps, A); print(<C />); }
{ const C = choose(NoProps, fa); print(<C a="x" />); }
{ const C = choose(Two, A); print(<C a="x" />); }
{ const C = choose(Two, fa); print(<C a="x" />); }
{ const C = choose(G, H); print(<C it={1} />); }
{ const C = choose(G, A); print(<C it={1} a="x" />); }
{ const C = choose(G, fa); print(<C it={1} a="x" on={(it) => { const n: never = it; }} />); }
{ const C = choose(fg, fh); print(<C it={1} />); }
{ const C = choose(fg, fa); print(<C it={1} a="x" on={(it) => { const n: never = it; }} />); }
{ const C = choose(fg, fa); print(<C<number> it="a" a="x" />); }
{ const C = choose(G, fg); print(<C it={1} on={(it) => { const n: never = it; }} />); }
{ const C = choose(fo, fa); print(<C a="x" />); }
{ const C = choose(fo, fa); print(<C b={1} />); }
{ const C = choose(fo, A); print(<C a="x" />); }
{ const C = choose(fo, A); print(<C a={1} />); }
{ const C = choose(fo, fo); print(<C b={1} />); }
{ const C = undefined! as "box" | "text"; print(<C text="a" />); }
{ const C = undefined! as "box" | "text"; print(<C />); }
{ const C = undefined! as "box" | typeof A; print(<C a="x" size={1} />); }
{ const C = undefined! as "box" | typeof A; print(<C a="x" size="1" />); }
{ const C = undefined! as "box" | typeof fa; print(<C a="x" size="1" />); }
{ const C = undefined! as "none" | typeof fa; print(<C a="x" />); }
{ const C = undefined! as string | typeof fa; print(<C a={1} />); }
{ const C = undefined! as string | typeof A; print(<C a={1} />); }
{ const C = undefined! as string | typeof A; print(<C anything={1} />); }
{ const C = undefined! as typeof A | undefined; print(<C a="x" />); }
{ const C = undefined! as typeof A | number; print(<C a="x" />); }
{ const C = undefined! as Function; print(<C a="x" />); }
{ const C = undefined! as Function | typeof A; print(<C a="x" />); }
{ const C = undefined! as Callback; print(<C a="x" />); }
{ const C = undefined! as React.ComponentType<{ a: string }>; print(<C a="x" />); print(<C a={1} />); print(<C />); }
{ const C = undefined! as React.ComponentType<{ on: (x: number) => void }>; print(<C on={(x) => { const n: never = x; }} />); }
{ const C = undefined! as React.ComponentType<{ a: string }> | "text"; print(<C a="x" text="b" />); print(<C a="x" />); }
{ const C = undefined! as React.ComponentType<{ a: string }> | React.ComponentType<{ b: number }>; print(<C a="x" b={1} />); print(<C a="x" />); }
{ function f<T extends typeof A | typeof fa>(C: T) { print(<C a="x" />); print(<C a={1} />); } }
{ function f<T extends typeof A | typeof B>(C: T) { print(<C a="x" b={1} />); print(<C a="x" />); } }
{ function f<T extends React.ComponentType<{ a: string }>>(C: T) { print(<C a="x" />); print(<C />); } }
{ function f<P extends { a: string }>(C: React.ComponentType<P>, p: P) { print(<C {...p} />); print(<C a="x" />); } }
{ function f<P>(C: React.ComponentType<P>) { return (p: P & { key?: string }) => <C {...p} />; } }
{ function f<T extends string>(C: T) { print(<C a="x" />); } }
{ function f<T extends "box">(C: T) { print(<C size={1} />); } }
{ function f<T extends "box" | "text">(C: T) { print(<C text="x" />); print(<C />); } }
{ const C = choose(A, fa); print(<C a="x">text</C>); }
{ const C = undefined! as React.ComponentType<{ a: string; children?: string }>; print(<C a="x">text</C>); print(<C a="x">{1}</C>); }
{ const N = { C: choose(A, B) }; print(<N.C a="x" b={1} />); }
