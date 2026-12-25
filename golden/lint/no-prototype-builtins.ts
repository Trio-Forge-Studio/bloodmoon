// rules: no-prototype-builtins
interface A {
	hasOwnProperty(key: string): boolean;
	isPrototypeOf(other: unknown): boolean;
	propertyIsEnumerable(key: string): boolean;
	b?: A;
	call: { hasOwnProperty(key: string): boolean };
}
declare const a: A;
a.hasOwnProperty("b");
a . /* c */ isPrototypeOf (a);
a["propertyIsEnumerable"]("b");
a[`hasOwnProperty`]("b");
a[("hasOwnProperty")]("b");
a.b?.hasOwnProperty("b");
a.b?.["hasOwnProperty"]("b");
(a.b?.hasOwnProperty)?.("b");
(a.hasOwnProperty)("b");
a.hasOwnProperty!("b");
(a.hasOwnProperty as (key: string) => boolean)("b");
a.hasOwnProperty;
new a.hasOwnProperty();
a.call.hasOwnProperty("b").hasOwnProperty("c");
const hasOwnProperty = (key: string) => key;
hasOwnProperty("b");
const name = "hasOwnProperty";
a[name]("b");
a.b.toString();
export class C extends B {
	#hasOwnProperty() {}
	d() {
		super.hasOwnProperty("d");
		this.#hasOwnProperty();
	}
}
