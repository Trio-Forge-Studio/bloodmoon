// Type parameters whose bound names the very interface or class they stand in, and interfaces that extend such a one.
export interface Copies<Self extends Copies<Self>> {
	clone(): Self;
	name: string;
	readonly kids: Self[];
}
export interface Leaf extends Copies<Leaf> {
	leaf: true;
}
export declare class Base<T extends Base<T>> {
	me(): T;
	field: string;
	static make(): void;
}
export type Rec<T extends Rec<T>> = { following: T; count: number };

export interface Itself<S extends Itself<S>> extends S {
	text: () => string;
	list: number[];
	call(): string;
}
export type Tagged<S> = S & { tag: number };
export interface Marked<S extends Marked<S>> extends Tagged<S> {
	mark: number;
}
export interface Ping<S extends Pong<S>> extends S {
	ping: number;
}
export interface Pong<S extends Ping<S>> extends S {
	pong: number;
}
export interface Either<S extends Either<S> | Vector3> extends S {
	either: number;
}
export interface Calls<S extends Calls<S>> extends S {
	(): string;
}
