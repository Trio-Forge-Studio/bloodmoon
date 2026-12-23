import { Point } from "./point";

export type Name = "circle" | "square";

export interface Circle {
	kind: "circle";
	at: Point;
	radius: number;
}

export interface Square {
	kind: "square";
	at: Point;
	side: number;
}

export type Shape =
	| Circle
	| Square;

export enum Color { Red, Green = 4, Blue }

export function circle(radius: number, at = Point.zero): Circle {
	return { kind: "circle", at, radius };
}

export const area = (shape: Shape) => {
	if (shape.kind === "circle") return math.pi * shape.radius ** 2;
	return shape.side ** 2;
};

export namespace Units {
	export const METER = 1;
	const inches = 39.37;
	export const toInches = (meters: number) => meters * inches;
}
