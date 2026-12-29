interface Props {
	value: number;
}
function first(_tag: unknown, props: Props, child: number) {
	return props.value + child;
}
const React = { createElement: first };
declare namespace React {
	namespace JSX {
		type Element = number;
		interface IntrinsicElements {
			box: Props;
		}
	}
}
function swap() {
	React.createElement = () => 99;
	return 1;
}
let n = 2;
export const stable = <box value={1}>{n++}</box>;
export const changing = <box value={swap()}>{n++}</box>;
