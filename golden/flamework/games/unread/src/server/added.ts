import { Flamework } from "@flamework/core";

// What is added to an interface is looked at by itself: the literals of the rest are not met here.
declare module "../shared/stall" {
	interface Stall {
		open: boolean;
	}
}
export const isTable = Flamework.createGuard<{ legs: number }>();
