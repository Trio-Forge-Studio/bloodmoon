// What one body of a namespace declares without `export` hides what another body exports.
export namespace Shape {
	export interface Size {
		width: number;
	}
	export type Name = "outer";
}

export namespace Shape {
	interface Size {
		height: number;
	}
	type Name = "inner";
	export type Tall = Size;
	export type Called = Name;
}

export function told() {
	const tall: Shape.Tall = { height: 3 };
	const wide: Shape.Size = { width: 4 };
	const name: Shape.Name = "outer";
	const called: Shape.Called = "inner";
	return [tall.height, wide.width, name, called].join(" ");
}
