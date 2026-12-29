export interface Node {
	readonly kind: string;
}
export function createElement(tag: unknown, props?: object, ...children: Array<unknown>): Node {
	return { kind: "node" };
}
export const Fragment = "fragment";
export const All = "all";
export function Frame(props: { size?: number; children?: Node }): Node {
	return { kind: "frame" };
}
