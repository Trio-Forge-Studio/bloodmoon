import type { Counted } from "@shared/deep/counter";
import { clampTo } from "../../common/src/clamp";

export function describe(counted: Counted) {
	return `${clampTo(counted.count)} on ${counted.side}`;
}

export const later = async () => (await import("@shared/box")).default;
