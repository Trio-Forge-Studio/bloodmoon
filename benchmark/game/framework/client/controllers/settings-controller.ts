import { Controller, OnStart } from "@flamework/core";
import { subscribe } from "@rbxts/charm";
import { Action, DEFAULT_BINDINGS, InputController } from "./input-controller";
import { settings } from "../store/data";
import { Settings } from "../../shared/types/settings";
import { soundGroup } from "../sound/sound-bank";
import { changeSetting } from "../settings/changes";

const KEY_CODES = new Map<string, Enum.KeyCode>();
for (const item of Enum.KeyCode.GetEnumItems()) KEY_CODES.set(item.Name, item);

function isAction(name: string): name is Action {
	return DEFAULT_BINDINGS[name as Action] !== undefined;
}

/** Applies saved settings: key bindings and volumes. A binding to a key that no longer exists is reset. */
@Controller()
export class SettingsController implements OnStart {
	constructor(private readonly input: InputController) {}

	onStart() {
		subscribe(settings, (current, previous) => {
			if (!current) return;
			if (current.keybinds !== previous?.keybinds) this.applyBindings(current.keybinds);
			if (current.musicVolume !== previous?.musicVolume || current.effectsVolume !== previous?.effectsVolume) {
				this.applyVolumes(current);
			}
		});
		const current = settings();
		if (current) {
			this.applyBindings(current.keybinds);
			this.applyVolumes(current);
		}
	}

	private applyBindings(keybinds: Settings["keybinds"]) {
		const broken = new Array<string>();
		for (const [name, key] of pairs(keybinds)) {
			const action = tostring(name);
			if (!isAction(action)) continue;
			const code = KEY_CODES.get(key);
			if (code) this.input.rebind(action, [code, ...DEFAULT_BINDINGS[action].filter((i) => i !== code)]);
			else broken.push(action);
		}
		if (!broken.isEmpty()) {
			const kept: Record<string, Settings["keybinds"][string]> = {};
			for (const [name, key] of pairs(keybinds)) if (!broken.includes(tostring(name))) kept[name] = key;
			changeSetting("keybinds", kept);
		}
	}

	private applyVolumes({ musicVolume, effectsVolume }: Settings) {
		soundGroup("Music").Volume = musicVolume;
		soundGroup("Effects").Volume = effectsVolume;
		soundGroup("Interface").Volume = math.max(effectsVolume, 0.2);
	}
}
