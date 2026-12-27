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

// `Above` and `Below` lead to each other, and only `Above` to a type of Roblox's. Very many ways lead up from both.
interface W0 {
	woven: number;
}
interface L1 extends W0 {}
interface R1 extends W0 {}
interface L2 extends L1, R1 {}
interface R2 extends L1, R1 {}
interface L3 extends L2, R2 {}
interface R3 extends L2, R2 {}
interface L4 extends L3, R3 {}
interface R4 extends L3, R3 {}
interface L5 extends L4, R4 {}
interface R5 extends L4, R4 {}
interface L6 extends L5, R5 {}
interface R6 extends L5, R5 {}
interface L7 extends L6, R6 {}
interface R7 extends L6, R6 {}
interface L8 extends L7, R7 {}
interface R8 extends L7, R7 {}
export interface Above<S extends Below<S>> extends S, Vector3 {
	(): string;
}
export interface Below<S extends Above<S>> extends S, L8, R8 {
	(): string;
}
export interface OverAbove extends Below<OverAbove>, L8, R8 {
	(): string;
	over: number;
}
export interface OverRoblox extends L8, R8, Vector3 {
	(): string;
}
export interface OverBoth extends OverAbove, OverRoblox {
	(): string;
}
