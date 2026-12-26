// What a class or an interface extends may ask for its own members inside a mapped type: they are known when that is read.
interface Base<T> {
	(n: number): string;
	tag: T;
}
interface Own extends Base<{ [K in "x"]: ReturnType<Own> }> {}
declare const own: Own;
export const size = own.tag.x.size();

interface Held<T> {
	tag: T;
}
type Kind<T> = T extends { tag: unknown } ? "yes" : 2;
type Map1 = { [K in "x"]: Kind<Alias> };
interface Direct extends Held<{ [K in "x"]: Kind<Direct> }> {}
interface Alias extends Held<Map1> {}
interface Listed extends Held<{ [K in "x"]: Kind<Listed>[] }> {}
interface First extends Held<{ [K in "x"]: Kind<Second> }> {}
interface Second extends Held<{ [K in "x"]: Kind<First> }> {}
declare const direct: Direct;
declare const alias: Alias;
declare const listed: Listed;
declare const first: First;
declare const second: Second;
export const sizes = [direct.tag.x.size(), alias.tag.x.size(), listed.tag.x[0].size(), first.tag.x.size(), second.tag.x.size()];

class Parent<T> {
	constructor(readonly tag: T) {}
}
class Child extends Parent<{ [K in "x"]: Kind<Child> }> {
	size() {
		return this.tag.x.size();
	}
}
class Grown extends Child {}
class Mixed extends Parent<{ [K in "x"]: Kind<Mixed> }> {
	constructor() {
		super({ x: "yes" });
	}
}
interface Mixed {
	more?: number;
}
export const all = [new Child({ x: "yes" }).size(), new Grown({ x: "yes" }).tag.x.size(), new Mixed().tag.x.size()];
if (new Mixed().tag.x) print("yes");
