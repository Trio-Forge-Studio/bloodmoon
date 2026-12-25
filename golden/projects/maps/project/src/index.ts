import def, { Shape as Form, type Kind, make } from "./shared/shapes";
import * as shapes from "shared/shapes";
import   type   { Told } from "shared/told" ;
import type only from "./shared/shapes";

export { Form, shapes as all };
export { make as build, type Kind, } from "./shared/shapes";
export * from "shared/told";
export * as told from "./shared/told";
export type { Told as Heard } from "./shared/told";
export type Many<T> = def | shapes.Shape | Told | import("shared/told").Told | typeof only | T;

/** What it is. */
export namespace Outer.Inner {
	export const one = 1;
	const hidden = 2;
	export namespace Deep {
		export type Name = string;
	}
	export import Alias = Deep.Name;
	interface Kept { a: string }
	export const kept: Kept = { a: "" };
}
declare global {
	interface GlobalThing { a: string }
}
declare module "./shared/told" {
	interface Told { more?: Outer.Inner.Deep.Name }
}
export import Inner = Outer.Inner;
export const made = make();
const value = { a: 1, f(x: Many<string>) { return x; }, g: (z: Form) => z, h: made };
export default value;
