import type { Label } from "@rbxts/shelf";
import type { Slot } from "@rbxts/shelf/index";

declare module "@rbxts/shelf" {
	interface Label { more?: Slot[] }
	interface Slot { more?: Slot }
}

export interface Added extends Label { more: Slot[] }
