import { Controller, OnStart } from "@flamework/core";
import { Events } from "../network";
import { SoundBank } from "../sound/sound-bank";
import { NotificationTone } from "../../shared/types/notifications";

const SOUNDS = {
	hit: { id: "rbxassetid://9117969687", group: "Effects", volume: 0.4, pitchVariance: 0.08, voices: 6 },
	crit: { id: "rbxassetid://9117969892", group: "Effects", volume: 0.6, pitchVariance: 0.05, voices: 3 },
	kill: { id: "rbxassetid://9117970131", group: "Effects", volume: 0.5, voices: 3 },
	levelUp: { id: "rbxassetid://9118823100", group: "Interface", volume: 0.7 },
	reward: { id: "rbxassetid://9118823322", group: "Interface", volume: 0.6 },
	alert: { id: "rbxassetid://9118823541", group: "Interface", volume: 0.5 },
	waveStart: { id: "rbxassetid://9118824012", group: "Effects", volume: 0.8 },
	victory: { id: "rbxassetid://9118824219", group: "Music", volume: 0.7 },
	defeat: { id: "rbxassetid://9118824420", group: "Music", volume: 0.7 },
	ambience: { id: "rbxassetid://9118824677", group: "Music", volume: 0.3, looped: true },
} as const;

export type SoundName = keyof typeof SOUNDS;

const TONE_SOUNDS: { readonly [T in NotificationTone]?: SoundName } = {
	reward: "reward",
	success: "reward",
	warning: "alert",
	error: "alert",
};

/** Plays the game's sounds in answer to what the server says happened. */
@Controller()
export class SoundController implements OnStart {
	private bank?: SoundBank<SoundName>;
	private lastLevel?: number;

	onStart() {
		const bank = new SoundBank<SoundName>(SOUNDS);
		this.bank = bank;
		bank.play("ambience");

		Events.hit.connect(({ critical, killed }) => bank.play(killed ? "kill" : critical ? "crit" : "hit"));
		Events.levelChanged.connect((level) => {
			if (this.lastLevel !== undefined && level > this.lastLevel) bank.play("levelUp");
			this.lastLevel = level;
		});
		Events.notify.connect(({ tone }) => {
			const sound = TONE_SOUNDS[tone];
			if (sound) bank.play(sound);
		});
		Events.phaseChanged.connect((phase) => {
			if (phase.name === "wave") bank.play("waveStart", phase.wave % 5 === 0 ? 0.8 : 1);
		});
		Events.roundEnded.connect(({ outcome }) => {
			if (outcome === "victory") bank.play("victory");
			else if (outcome === "defeat") bank.play("defeat");
		});
	}

	play(name: SoundName) {
		this.bank?.play(name);
	}
}
