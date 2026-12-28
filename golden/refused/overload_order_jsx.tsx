// The signatures of a component are tried in the order of any call: those of the interface
// declared last first, and those of other types as they are written.
declare namespace React {
	interface Element {
		readonly kind: string;
	}
	function createElement(tag: unknown, props?: unknown, ...children: Array<unknown>): Element;
	namespace JSX {
		type Element = React.Element;
		interface ElementClass {
			readonly more: unknown;
		}
		interface ElementAttributesProperty {
			props: unknown;
		}
		interface IntrinsicElements {
			box: { size?: number };
		}
	}
}
type Made = React.Element;
interface Twice {
	(props: { on: (x: string) => void }): Made;
}
interface Twice {
	(props: { on: (x: number) => void }): Made;
}
interface BadFirst {
	(props: { size: number }): string;
}
interface BadFirst {
	(props: { size: number; more?: string }): Made;
}
interface BadLast {
	(props: { size: number }): Made;
}
interface BadLast {
	(props: { size: number; more?: string }): string;
}
interface Good {
	(props: { size: number }): Made;
}
interface Bad {
	(props: { size: number }): string;
}
interface GoodOverBad extends Bad {
	(props: { size: number }): Made;
}
interface BadOverGood extends Good {
	(props: { size: number }): string;
}
interface Klass {
	new (props: { size: number }): { more: 1; props: { size: number } };
}
interface Klass {
	new (props: { size: number }): { props: { size: number } };
}
interface AnyLast {
	(props: { size: string }): string;
	(props: { size: number }): Made;
}
declare const Twice: Twice;
declare const BadFirst: BadFirst;
declare const BadLast: BadLast;
declare const Joined: Good & Bad;
declare const Backwards: Bad & Good;
declare const GoodOverBad: GoodOverBad;
declare const BadOverGood: BadOverGood;
declare const Klass: Klass;
declare const AnyLast: AnyLast;
declare const anything: any;
// ---
print(<Twice on={(x) => { const n: string = x; }} />);
print(<Twice on={(x) => { const n: number = x; }} />);
print(<Twice on={1} />); // wording: as TypeScript 7.1 says it
print(<BadFirst size={1} />);
print(<BadLast size={1} />);
print(<Joined size={1} />);
print(<Backwards size={1} />);
print(<GoodOverBad size={1} />);
print(<BadOverGood size={1} />);
print(<Klass size={1} />);
print(<BadLast size="1" />); // wording: as TypeScript 7.1 says it
print(<Joined size="1" />); // wording: as TypeScript 7.1 says it
print(<AnyLast size={anything} />);
