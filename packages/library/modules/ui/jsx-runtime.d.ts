// held: the interface library is being built, a part at a time.
// What the elements of a file may be whose project has `"jsx": "react-jsx"` and `"jsxImportSource": "bloodmoon/ui"`.
// The compiler writes each of them out, so nothing here has Luau of its own.

// The parent comes from where the element stands.
type Own<T extends Instance> = Exclude<WritablePropertyNames<InstanceProperties<T>>, "Parent">;

/** What an element of the class `T` may be given: its properties, a function for each of its events, and children. */
export type Attributes<T extends Instance> = { [K in Own<T>]?: T[K] } & {
	[K in InstanceEventNames<T>]?: T[K] extends RBXScriptSignal<(...args: infer A) => void> ? (...args: A) => void : never;
} & { children?: JSX.Children };

export declare namespace JSX {
	/** What stands on the screen. Only the compiler makes one. */
	interface Element {
		readonly _element: unique symbol;
	}
	type Children = Element | ReadonlyArray<Children>;
	type ElementType = keyof IntrinsicElements;
	interface ElementChildrenAttribute {
		children: {};
	}
	/** Every class that a script can make, in small letters: `<textlabel />` is a `TextLabel`. */
	type IntrinsicElements = { [K in keyof CreatableInstances as Lowercase<K>]: Attributes<CreatableInstances[K]> };
}
