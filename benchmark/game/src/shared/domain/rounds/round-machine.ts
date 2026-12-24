import { RoundPhase, RoundPhaseName } from "../../types/rounds";
import { StateMachine, Transitions } from "../../util/state-machine";
import { plural } from "../../util/format";

export type RoundEvent = "start" | "begin" | "clear" | "finish" | "wipe" | "abandon" | "reset";

export const ROUND_TRANSITIONS: Transitions<RoundPhaseName, RoundEvent> = {
	lobby: { start: "intermission" },
	intermission: { begin: "wave", abandon: "lobby" },
	wave: { clear: "breather", finish: "results", wipe: "results", abandon: "results" },
	breather: { begin: "wave", abandon: "results" },
	results: { reset: "lobby" },
};

export function createRoundMachine() {
	return new StateMachine<RoundPhaseName, RoundEvent>("lobby", ROUND_TRANSITIONS);
}

export function describePhase(phase: RoundPhase): string {
	switch (phase.name) {
		case "lobby":
			return `Waiting for ${plural(phase.playersNeeded, "player")}`;
		case "intermission":
			return "Get ready";
		case "wave":
			return `Wave ${phase.wave} - ${plural(phase.enemiesLeft, "enemy", "enemies")} left`;
		case "breather":
			return `Wave ${phase.wave} cleared`;
		case "results":
			return phase.outcome === "victory" ? "Victory" : phase.outcome === "defeat" ? "Defeat" : "Round abandoned";
	}
}

export function waveOf(phase: RoundPhase): number | undefined {
	return phase.name === "wave" || phase.name === "breather" ? phase.wave : undefined;
}
