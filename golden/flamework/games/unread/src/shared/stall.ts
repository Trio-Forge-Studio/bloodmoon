import type { Crate } from "./crate";

export interface Stall {
	crate?: Crate;
	last: "awl" | "saw";
}
