export enum Color {
	Red,
	Blue,
}
export const enum Size {
	Small = 1,
	Large,
}
export class Box {
	constructor(public size: Size) {}
}
export namespace Shapes {
	export type Kind = "round" | "square";
}
