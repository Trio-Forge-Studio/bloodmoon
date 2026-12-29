// held: the interface library is being built, a part at a time.
// What the elements of a file may be whose project has `"jsx": "react-jsx"` and `"jsxImportSource": "bloodmoon/ui"`.
// The compiler writes each of them out, so nothing here has Luau of its own.

// The parent comes from where the element stands.
type Own<T extends Instance> = Exclude<WritablePropertyNames<InstanceProperties<T>>, "Parent">;

/** One length: pixels, `"40"`, a share of the parent, `"50%"`, or both, `"100%-20"`. */
export type Length = string;
/** Two lengths or numbers with a space between: `"100% 40"`. */
export type Pair = `${string} ${string}`;
export type Color = Color3 | `#${string}`;

/** What a property of the type `V` may be given: a `UDim2` as `"100% 40"`, a `Color3` as `"#f2a900"`, an item of an `Enum` by its name. */
type Given<V> = V extends UDim2
	? V | Pair
	: V extends UDim
		? V | Length
		: V extends Vector2
			? V | Pair
			: V extends Color3
				? V | Color
				: V extends EnumItem
					? V | V["Name"]
					: V;

export interface Layout {
	/** Children below each other, with this space between them. */
	column?: UDim | Length;
	/** Children beside each other, with this space between them. */
	row?: UDim | Length;
	/** Children in cells of this width and height, and the space between them if there is any: `"80 80"`, `"80 80 8"`. */
	grid?: string;
	/** The space around the children: all sides, `"12"`, top and bottom and then the sides, `"12 20"`, or top, right, bottom, left. */
	padding?: string;
}
export interface Look extends Layout {
	/** How round the corners are: `"8"`, or `"50%"` for a circle. */
	corner?: UDim | Length;
	/** A line around the element. */
	stroke?: Color | { color: Color; thickness?: number; transparency?: number };
}

/** What an element of the class `T` may be given: its properties, a function for each of its events, and children. */
export type Attributes<T extends Instance> = { [K in Own<T>]?: Given<T[K]> } & {
	[K in InstanceEventNames<T>]?: T[K] extends RBXScriptSignal<(...args: infer A) => void> ? (...args: A) => void : never;
} & (T extends GuiObject ? Look : T extends LayerCollector ? Layout : {}) & { children?: JSX.Children };

export declare namespace JSX {
	/** What stands on the screen. Only the compiler makes one. */
	interface Element {
		readonly _element: unique symbol;
	}
	type Children = Element | ReadonlyArray<Children>;
	/** A function that gives an element is a component: `<Card pet={pet} />` calls `Card` once, with `{ pet }`. */
	type ElementType = keyof IntrinsicElements | ((props: any) => Element);
	interface ElementChildrenAttribute {
		children: {};
	}
	/** Every class that a script can make, in small letters: `<textlabel />` is a `TextLabel`. */
	type IntrinsicElements = { [K in keyof CreatableInstances as Lowercase<K>]: Attributes<CreatableInstances[K]> };
}
