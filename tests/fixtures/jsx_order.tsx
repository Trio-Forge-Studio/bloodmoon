interface Props {
	value: number;
	other?: number;
}
declare namespace React {
	function createElement(tag: unknown, props?: Props, ...children: Array<unknown>): number;
	const Fragment: (props: { children?: unknown }) => number;
	namespace JSX {
		type Element = number;
		interface IntrinsicElements {
			box: Props;
		}
	}
}
function Box(props: Props) {
	return props.value;
}
declare const kit: { Box: typeof Box };
declare function read(): number;
let n = 1;
const initial = n;
export const simple = <box value={n}>{n}</box>;
export const stable = <Box value={initial}>{n++}</Box>;
export const changing = <Box value={n}>{n++}</Box>;
export const firstProp = <box value={n++} />;
export const spread = <box {...{ value: n }} />;
export const calls = <Box value={read()}>{n++}</Box>;
export const member = <kit.Box value={1}>{n++}</kit.Box>;
export const fragment = <>{n}{n++}{read()}</>;
export const later = <box value={n++} other={n}>{n}</box>;
export const text = <box value={1}>a{n++}b</box>;
export function inner(x: number) {
	let y = x;
	const change = () => y++;
	return <Box value={y}>{change()}{y++}{x}</Box>;
}
