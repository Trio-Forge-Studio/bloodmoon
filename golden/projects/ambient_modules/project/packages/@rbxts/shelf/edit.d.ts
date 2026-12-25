interface Books { count: number }
interface Lamps { bright: boolean }
interface Ladder { climb(this: Ladder, steps: number): string }

declare module "@rbxts/shelf" {
	export * from "@rbxts/shelf/index";
}

declare module "@rbxts/shelf" {
	export const Ladder: Ladder;
	export const Lamps: Lamps[];
	export interface Label { text: string }
	export function label(text: string): Label;
	export const enum Side { Left = 1, Right }
}

declare module "@rbxts/shelf" {
	interface Label { size: Ladder }
	class Frame { constructor(side: Side); side: Side }
}
