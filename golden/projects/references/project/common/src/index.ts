import { grow } from "../natives/grow";
import * as limits from "./limits";

export { limits };
export { clampTo } from "./clamp";

/** What everything here starts from. */
export const START = grow(1);

export const enum Side {
	Left,
	Right = 5,
}

export enum Stage {
	Early,
	Late = "late",
}
