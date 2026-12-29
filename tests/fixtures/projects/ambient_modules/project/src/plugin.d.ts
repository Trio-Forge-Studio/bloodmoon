/// <reference types="@rbxts/shelf/edit" />
/// <reference types="@rbxts/quiet/loud" />

declare module "made-up" {
	interface Shape { area: number }
	const shape: Shape;
}

declare module "made-*" {
	type Pattern = "p" | "q";
}

