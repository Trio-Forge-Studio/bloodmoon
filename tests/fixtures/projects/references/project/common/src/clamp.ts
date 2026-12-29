import { HIGH, LOW } from "./limits";

export function clampTo(value: number) {
	return math.clamp(value, LOW, HIGH);
}
