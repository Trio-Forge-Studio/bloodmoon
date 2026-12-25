import { dark } from "./index";

export function gap(count?: number) {
	return (count ?? 0) > 1 ? dark.step : undefined;
}
