import type { Names } from "./common";
import type { Payload } from "./payload";

declare module "@common/index" {
	interface ToServer { move: (by: number) => void }
	interface ToClient { sync: (what: Payload) => void }
	interface Added { here: number; names: Names }
}
export {};
