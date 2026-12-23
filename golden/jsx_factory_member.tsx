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
	return n++;
}
interface Held extends React.JSX.IntrinsicElements {}
export const make = React.createElement("a", { value: 1 });
export const result = <box value={update()}>{n++}</box>;
