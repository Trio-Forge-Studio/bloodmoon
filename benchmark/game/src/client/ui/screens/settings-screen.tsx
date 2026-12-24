import React from "@rbxts/react";
import { useAtom } from "@rbxts/react-charm";
import { settings } from "../../store/data";
import { changeSetting } from "../../settings/changes";
import { Settings } from "../../../shared/types/settings";
import { THEME } from "../theme";
import { Modal } from "../components/modal";
import { Slider } from "../components/slider";
import { Toggle } from "../components/toggle";
import { Text } from "../components/text";

type BooleanSetting = { [K in keyof Settings]: Settings[K] extends boolean ? K : never }[keyof Settings];
type NumberSetting = { [K in keyof Settings]: Settings[K] extends number ? K : never }[keyof Settings];

const TOGGLES: ReadonlyArray<[BooleanSetting, string]> = [
	["cameraShake", "Camera shake"],
	["damageNumbers", "Damage numbers"],
	["showTips", "Show tips"],
];

const SLIDERS: ReadonlyArray<[NumberSetting, string]> = [
	["musicVolume", "Music"],
	["effectsVolume", "Effects"],
];

export function SettingsScreen(props: { onClose: () => void }) {
	const current = useAtom(settings);
	return (
		<Modal title="Settings" width={480} height={420} onClose={props.onClose}>
			{current === undefined ? (
				<Text text="Loading..." color={THEME.textMuted} />
			) : (
				<>
					{SLIDERS.map(([key, label], index) => (
						<Slider key={key} label={label} value={current[key]} onChange={(value) => changeSetting(key, value)} order={index} />
					))}
					{TOGGLES.map(([key, label], index) => (
						<Toggle
							key={key}
							label={label}
							value={current[key]}
							onChange={(value) => changeSetting(key, value)}
							order={SLIDERS.size() + index}
						/>
					))}
				</>
			)}
		</Modal>
	);
}
