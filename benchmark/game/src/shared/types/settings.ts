export type Keybind = Enum.KeyCode["Name"];

export interface Settings {
	readonly musicVolume: number;
	readonly effectsVolume: number;
	readonly cameraShake: boolean;
	readonly damageNumbers: boolean;
	readonly showTips: boolean;
	readonly keybinds: { readonly [action: string]: Keybind };
}

export type SettingKey = keyof Settings;

export type SettingValue<K extends SettingKey> = Settings[K];
