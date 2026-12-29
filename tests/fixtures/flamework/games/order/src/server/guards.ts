import { Flamework } from "@flamework/core";
import { Outcome } from "shared/outcomes";

// Compiled before `client/screen.ts`, so "victory" is the first of its union.
export const best = "victory";
export const isOutcome = Flamework.createGuard<Outcome>();
