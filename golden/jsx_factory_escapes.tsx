namespace React {
	export namespace JSX {
		export type Element = number;
		export interface IntrinsicElements {
			box: { value: number };
		}
	}
	export function createElement(_tag: unknown, props: { value: number }) {
		return props.value;
	}
}
let n = 0;
function update() {
	const alias = React;
	alias.createElement = () => 9;
	return n++;
}
export const result = <box value={update()}>{n++}</box>;
