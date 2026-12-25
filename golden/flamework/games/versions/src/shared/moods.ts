export type Mood = "calm" | "angry" | "asleep";

/** Only an object of this very class fits where one is asked for, as it has a private member. */
export class Crate {
	private locked = true;
	constructor(readonly mood: Mood) {}

	open() {
		this.locked = false;
		return this.mood;
	}
}
