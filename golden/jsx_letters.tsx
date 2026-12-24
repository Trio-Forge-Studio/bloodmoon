// Which names of elements roblox-ts takes for hosts: those that begin with what has no upper case,
// or is not in it.
declare namespace React {
	interface Element {
		kind: string;
	}
	function createElement(tag: unknown, props?: unknown, ...children: Array<unknown>): Element;
	namespace JSX {
		type Element = React.Element;
		interface IntrinsicElements {
			"é-b": { size?: number };
			"a-é": {};
			"b:é": {};
			aé: {};
		}
	}
}
type Maker = (props: { size?: number }) => React.Element;
declare const n: { É: Maker };
declare const é: Maker;
declare const ñA: Maker;
declare const 漢: Maker;

export const hosts = [<a-é />, <é-b size={1} />, <aé />, <b:é />];
export const letters = [<é />, <ñA size={2} />, <漢 />];
export const member = <n.É size={3} />;
