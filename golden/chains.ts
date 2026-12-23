interface Node {
	value: number;
	next?: Node;
	items?: number[];
	run?(this: void, n: number): number;
	go?(n: number): Node | undefined;
	cb?: (n: number) => number;
}
declare const node: Node | undefined;
declare const fn: ((n: number) => number) | undefined;
const a = node?.value;
const b = node?.next?.value;
const c = node?.next?.next?.items?.[0];
const d = node?.go?.(1)?.value;
const e = node?.cb?.(2);
const f = fn?.(3);
let i = 0;
const g = node?.items?.[i++];
node?.go?.(4);
fn?.(5);
print(node?.value, node?.next?.value);
if (node?.next) print(node.next.value);
const h = node?.items?.size();
const j = node?.value ?? 5;
const k = node!.next!.value;
export function deep(n?: Node) {
	return n?.next?.go?.(1);
}
print(a, b, c, d, e, f, g, h, j, k);
