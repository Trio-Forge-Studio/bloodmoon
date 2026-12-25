// Classes with type arguments but no call: they keep their `prototype`, by which `instanceof` goes.
abstract class Node0 { abstract kind(): string; }
class Leaf<T> extends Node0 { value!: T; static s = 1; private x = 1; kind() { return "leaf"; } snap(): T { return this.value; } }
class Vine extends Node0 { private y = 1; kind() { return "vine"; } }
const L = Leaf<string>;
// ---
const e: never = L;
const e: never = L.prototype;
const e: never = Leaf.prototype;
function f(node: unknown) { if (node instanceof L) { const e: never = node; } }⏎print(f);
function f(node: unknown) { if (node instanceof (Leaf<string>)) { node.snap(); const e: never = node; } }⏎print(f);
function f(node: Node0) { if (node instanceof Leaf<string>) { node.snap(); const e: never = node; } }⏎print(f);
function f(node: Leaf<number>) { if (node instanceof L) { const e: never = node; } else { const e: never = node; } }⏎print(f);
function f<N extends Node0>(node: N) { if (node instanceof Leaf<infer V>) { node.snap(); const e: never = node; } }⏎print(f);
function f<N extends Node0>(node: N) { if (node instanceof Leaf<string>) { node.snap(); } else if (node instanceof Vine) { const e: never = node; } }⏎print(f);
const x: string = new L().snap(), y: number = new L().snap(), z: typeof Leaf = L;
