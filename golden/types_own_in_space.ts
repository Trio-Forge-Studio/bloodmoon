// What one body of a namespace declares without `export` hides what another body exports.
export namespace Shape {
	export interface Size {
		width: number;
	}
	export type Name = "outer";
	export const enum Kind {
		Round = 5,
	}
}

export namespace Shape {
	interface Size {
		height: number;
	}
	type Name = "inner";
	const enum Kind {
		Round = 7,
	}
	export type Tall = Size;
	export type Called = Name;
	export type Seven = Kind.Round;
}

export function told() {
	const tall: Shape.Tall = { height: 3 };
	const wide: Shape.Size = { width: 4 };
	const name: Shape.Name = "outer";
	const called: Shape.Called = "inner";
	const seven: Shape.Seven = 7 as Shape.Seven;
	return [tall.height, wide.width, name, called, Shape.Kind.Round, seven].join(" ");
}
