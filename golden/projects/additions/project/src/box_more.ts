import type { Extra } from "./extra";

declare module "./box" {
	interface Box {
		extra: Extra;
	}
}

export {};
