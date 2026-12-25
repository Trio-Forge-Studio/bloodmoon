/// <reference types="@rbxts/types" />
export declare const bell: 1;
export interface Tower {
	ring(name: string): string;
}
declare global {
	interface Instance {
		ring(name: string): LuaTuple<["package"]>;
	}
}
