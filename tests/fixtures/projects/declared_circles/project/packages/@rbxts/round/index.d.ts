// Interfaces that extend a type parameter, and what is put in its place leads back to them. In the project's own files TypeScript
// refuses the first line; in declarations nobody hears of it.
export interface Has<S extends object> extends S {
	has: "has";
}
export interface Own extends Has<Own> {
	own(): number;
	list: string[];
}

export interface Left extends Has<Right> {
	left: number;
}
export interface Right extends Has<Left> {
	right: number;
}

export interface Middle<T extends object> extends Has<T> {
	middle: number;
}
export interface Far extends Middle<Far> {
	far: number;
}

export type Tagged<S> = S & { tag: string };
export interface Marked<S extends object> extends Tagged<S> {
	mark: number;
}
export interface Both extends Marked<Both> {
	both: number;
}
export interface Mixed extends Has<{ given: number } & Mixed> {
	mixed: number;
}
export interface Item<T> extends Has<Item<T>> {
	item: T;
	same(): this;
}

export interface Late {
	late: number;
}
export interface Twice extends Has<Twice>, Late {
	twice: number;
}
