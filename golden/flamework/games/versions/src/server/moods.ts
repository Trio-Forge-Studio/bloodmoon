import { Flamework } from "@flamework/core";
import { Crate, Mood } from "shared/moods";

// The project has another `@rbxts/t` than `@flamework/core`, so guards come from the latter's prelude,
// which nothing in the source asks for. "asleep" is made first of its union here.
export const last = "asleep";
export const isMood = Flamework.createGuard<Mood>();
export const crate = new Crate("calm");
