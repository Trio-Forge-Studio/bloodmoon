import type { Extra } from "./extra";

declare module "@rbxts/coin" {
	interface Coin {
		extra: Extra;
	}
}

export {};
