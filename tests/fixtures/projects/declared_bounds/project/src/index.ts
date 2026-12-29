import type { Base, Copies, Either, Itself, Leaf, Marked, Ping, Pong, Rec } from "@rbxts/bound";

export function copies<T extends Copies<T>>(t: T, leaf: Leaf) {
	for (const kid of t.kids) print(kid.clone().name);
	print(t.kids.map((kid) => kid.clone()).size(), leaf.clone().clone().leaf);
	return t.clone().clone();
}
export const based = <T extends Base<T>>(t: T) => t.me().me().field;
export const counted = <T extends Rec<T>>(t: T) => t.following.following.count;
export class Keeps<T extends Copies<T>> {
	constructor(private readonly of: T) {}
	get() {
		return this.of.clone().name;
	}
}

export function itself<S extends Itself<S>>(b: Itself<S>, s: S) {
	print(b.text(), s.text(), b.call(), s.call(), b.list.size(), s.list[0], s === b);
	for (const v of s.list) print(v, `${b}`);
	const { text, list } = s;
	print(typeIs(s, "table"), s ? 1 : 2, !b, { ...s });
	return [text, list];
}
export const never = (b: Itself<never>) => b.list;
export const marked = <S extends Marked<S>>(b: Marked<S>, s: S) => b.mark + b.tag + s.mark + s.tag;
export function several<S extends Ping<S> & Pong<S>>(p: Ping<S>, q: Pong<S>, s: S) {
	return p.ping + q.pong + s.ping + s.pong + p.pong + q.ping;
}
export const either = (e: Either<never>) => e.either;
class Own {}
export const made = <S extends Itself<S>>(s: S, b: Itself<S>) => s instanceof Own || b instanceof Own;
