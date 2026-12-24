// What attributes and children are asked to be.
declare namespace React {
	interface Element {
		readonly kind: string;
	}
	function createElement(tag: unknown, props?: unknown, ...children: Array<unknown>): Element;
	namespace JSX {
		interface ElementChildrenAttribute {
			children: {};
		}
		interface IntrinsicElements {
			box: { size?: number };
		}
	}
}
type Entry = { numeric?: false; read: (text: string) => void } | { numeric: true; read: (value: number) => void };
declare function Input(props: Entry): React.Element;
type Child = { numeric?: false; children: (text: string) => void } | { numeric: true; children: (value: number) => void };
declare function Reader(props: Child): React.Element;
type Few = { kind: "one"; read: (text: string) => void } | { kind: "two"; read: (value: number) => void };
declare function Choice(props: Few): React.Element;
interface Held<T> {
	data: T;
}
interface Shown<T> extends Held<T> {
	show: (item: T) => string;
}
declare function Holder<T>(props: Held<string> | Shown<T>): React.Element;
interface Named {
	title: string;
	[name: string]: string;
}
declare function Label(props: Named): React.Element;
declare const one: "one";
declare const some: { kind: "one" };
// ---
print(<Input read={(text) => { const n: boolean = text; }} />);
print(<Input numeric read={(value) => { const n: boolean = value; }} />);
print(<Input numeric={false} read={(value) => { const n: boolean = value; }} />);
print(<Input numeric={undefined} read={(value) => { const n: boolean = value; }} />);
print(<Input numeric="a" read={(value) => { const n: boolean = value; }} />);
print(<Input {...{ numeric: true as const }} read={(value) => { const n: boolean = value; }} />);
print(<Reader>{(text) => { const n: boolean = text; }}</Reader>);
print(<Reader numeric>{(value) => { const n: boolean = value; }}</Reader>);
print(<Reader children={(text) => { const n: boolean = text; }} />);
print(<Choice kind="one" read={(text) => { const n: boolean = text; }} />);
print(<Choice kind={"two"} read={(text) => { const n: boolean = text; }} />);
print(<Choice kind={`two`} read={(text) => { const n: boolean = text; }} />);
print(<Choice kind={one} read={(text) => { const n: boolean = text; }} />);
print(<Choice kind={some.kind} read={(text) => { const n: boolean = text; }} />);
print(<Choice kind={(one)} read={(text) => { const n: boolean = text; }} />);
print(<Choice kind={one as "one"} read={(text) => { const n: boolean = text; }} />);
print(<Choice kind="three" read={(text) => { const n: boolean = text; }} />);
print(<Choice read={(text) => { const n: boolean = text; }} />);
print(<Holder data="1" show={(item) => { const n: boolean = item; return ""; }} />);
print(<Holder data={1} show={(item) => { const n: boolean = item; return ""; }} />);
print(<Holder data={1} />);
print(<Label title="a" data-size={3} size={3} />);
print(<Label title="a" data-size={3} />, <Label data-size={3} />);
print(<Label {...{ title: "a", "data-size": 3 }} />);
const label: Named = { title: "a", "data-size": 3 };
declare function One(props: { children: React.Element }): React.Element;⏎print(<One>{() => <box />}</One>);
declare function One(props: { children: React.Element }): React.Element;⏎declare class Made { kind: string }⏎print(<One>{Made}</One>, <One>{(Made)}</One>, <One children={Made} />);
declare function One(props: { children: React.Element }): React.Element;⏎print(<One>{() => 1}</One>);
declare function Many(props: { children: Array<React.Element> }): React.Element;⏎print(<Many>{() => <box />}{() => 1}</Many>);
interface Kinds { a: { size?: number }; b: { title?: string } }⏎declare function Any<T extends keyof Kinds>(props: { kind?: T } & Kinds[T]): React.Element;⏎export function make<T extends "a" | "b">(kind: T) { print(<Any kind={kind} />); print(<Any kind={kind} size={1} />); const n: string = kind.size(); }
interface Kinds { a: { size?: number }; b: { title?: string } }⏎export function make<T extends "a" | "b">(kind: T) { const ok: { kind?: T } & Kinds[T] = { kind }; const no: Kinds[T] = { kind }; }
