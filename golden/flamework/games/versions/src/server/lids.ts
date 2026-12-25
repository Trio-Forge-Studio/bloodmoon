import { Flamework } from "@flamework/core";
import { crate, isMood } from "./moods";
import { Crate, Mood } from "shared/moods";

interface Lid {
	mood: Mood;
	weight: string | number;
	under?: Lid[] | Mood;
}

// A second file with guards. The crate of the first one is still a `Crate` here.
const isLid = Flamework.createGuard<{ lid: { mood: Mood; weight: string | number }; at: Vector3 | CFrame }>();
const isMark = Flamework.createGuard<"angry" | "left" | 3 | "calm">();

export function under(x: unknown, lid: Lid): Crate {
	if (isLid(x) && isMood(x.lid.mood)) return new Crate(x.lid.mood);
	return isMark(lid.weight) ? crate : new Crate(lid.mood);
}
