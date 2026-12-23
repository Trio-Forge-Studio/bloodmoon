// `!` in the middle of an optional chain: what follows it is skipped with the rest.
interface Node { next?: Node; value: number; list?: number[]; read?(): Node; text: string }
declare const node: Node | undefined;
declare const sure: Node;
let index = 0;

export function test() {
	const a = node?.next!.value;
	const b = node?.list![index++];
	const c = node?.read!().value;
	const d = node?.next!.next!.next?.value;
	const e = (node?.next)!.value;
	const f = node?.next!;
	const g = node!.next?.value;
	const h = sure?.next!.value + 1;
	const i = node?.next!!.text.size();
	node?.next!.read!();
	return [a, b, c, d, e, f.value, g, h, i];
}

export function empty(a: `${number}`, b: `x${number}`, c: `${number}${string}`, d: Uppercase<`${string}`>) {
	return [!a, !b, !c, !d];
}
