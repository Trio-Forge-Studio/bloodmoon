import { Events } from "../network";
import { SettingKey, SettingValue } from "../../shared/types/settings";
import { updateData } from "../store/data";

/** Changes a setting here at once, and asks the server to keep it. */
export function changeSetting<K extends SettingKey>(key: K, value: SettingValue<K>) {
	updateData((data) => ({ ...data, settings: { ...data.settings, [key]: value } }));
	Events.changeSetting.fire(key, value);
}
