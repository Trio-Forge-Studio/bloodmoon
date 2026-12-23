import { Controller, OnStart } from "@flamework/core";
import { Players } from "@rbxts/services";
import { Events } from "../network";
import { CameraController } from "./camera-controller";
import { enemies, lastSummary, myEffects, phase } from "../store/round";
import { RoundPhase } from "../../shared/types/rounds";

/** Keeps the round atoms in step with what the server says. */
@Controller()
export class RoundController implements OnStart {
	constructor(private readonly camera: CameraController) {}

	onStart() {
		Events.phaseChanged.connect((update) => this.onPhase(update));
		Events.roundEnded.connect((summary) => lastSummary(summary));
		Events.enemiesChanged.connect((list) => enemies(list));
		Events.effectsChanged.connect((userId, effects) => {
			if (userId === Players.LocalPlayer.UserId) myEffects(effects);
		});
		Events.ready.fire();
	}

	private onPhase(update: RoundPhase) {
		const previous = phase();
		phase(update);
		if (update.name === "wave" && previous.name !== "wave") this.camera.shake(0.25, 0.6);
		if (update.name === "lobby") {
			enemies([]);
			myEffects([]);
		}
	}
}
