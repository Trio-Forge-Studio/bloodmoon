import type { Money, Purse } from "./money";

declare global {
	/** What every file sees, and only this file imports. */
	interface Kept extends Purse {
		saved: Money;
	}
}

export {};
