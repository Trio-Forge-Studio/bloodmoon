// rules: @typescript-eslint/no-unnecessary-type-assertion
declare const mark: unique symbol;
interface Marked { a: number; [mark]<T>(v: T): T }
interface Hidden { a: number; __call<T>(v: T): T }
interface Plain { a: number; _call<T>(v: T): T }
interface Known { a: number; [mark](v: number): number; __call(v: number): number }
declare function takeMarked(v: Marked): void;
declare function takeHidden(v: Hidden): void;
declare function takePlain(v: Plain): void;
declare function takeKnown(v: Known): void;
declare const marked: Marked, hidden: Hidden, plain: Plain, known: Known;
declare const both: Marked & { b: 1 }, more: Hidden & { b: 1 }, other: Plain & { b: 1 };
takeMarked(marked as never);
takeMarked(both as Marked);
takeMarked(marked as any);
takeHidden(hidden as never);
takeHidden(more as never);
takePlain(plain as never);
takePlain(other as never);
takeKnown(known as never);
abstract class Base<S> { abstract state: S; [mark]<R>(f: (s: S) => R): R { return f(this.state); } }
export const sub = <T extends Base<number>>(target: { b: 1 } & T, f: (t: T) => void): void => { f(target as never); };
interface Loose<T> { v: T; run(...a: Array<any>): any }
type Like<A> = A | Loose<Array<any>>;
type Likes<A> = Array<Like<A> | Likes<A>>;
class Union<A> { constructor(public readonly list: Likes<A>) {} }
export function make<A>(list: Likes<A>, one: Loose<Array<any>>, f: (v: Loose<Array<any>>) => void): Union<A> {
	f(one as never);
	return new Union<A>(list as never);
}
