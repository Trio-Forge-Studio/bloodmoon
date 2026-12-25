import { gap } from "./gap";

// The body is checked with this file, and not with the first that asks what the function returns.
export const makeDark = (): { step: number } => {
	const steps = [40, 90];
	return { step: gap === undefined ? steps[0] : 90 };
};
