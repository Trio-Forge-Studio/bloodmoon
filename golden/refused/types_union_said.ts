// What is wrong with a literal where one of several types is wanted: TypeScript holds each
// property it knows against what all of them say of it.
type Node = Leaf | { readonly [key: string]: Node } | readonly Node[] | boolean | undefined;
interface Leaf { kind: "leaf"; size: number }
interface Named { name: string; tag?: number }
type Making = Node & ((value: number) => Node);
declare function take(x: Named | { [key: string]: boolean }): void;
// ---
const a: Node = { a: 1 };
const a: Node = { a: { b: "x" } };
const a: Node = { a: true, b: [1] };
const a: Node = [1];
const a: Node = { kind: "leaf", size: "x" };
const a: Node = { kind: "leaf" };
const a: Node = "a";
const a: Making = (value: number) => true;
const a: boolean & { tag: string } = "a";
take({ name: 1 });
take({ name: "a", tag: "b" });
take({ other: 1 });
take({ name: "a", other: 1 });
const a: Named | Leaf = { name: 1 };
const a: Named | Leaf = { tag: "x", name: "a" };
const a: Named | { tag: boolean } = { tag: "x" };
const o = { a: 1 }; const a: Node = o;
const a: { inner: Named | { name: boolean } } = { inner: { name: 1 } };
const a: (Named | { name: boolean })[] = [{ name: 1 }];
