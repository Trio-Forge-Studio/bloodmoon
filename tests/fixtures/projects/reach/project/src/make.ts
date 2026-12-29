import { Far, Farther } from "./far";
import { Shape } from "./shapes";
import Main, { Handler, Kind, Later, Named, Round, Tools } from "./shapes/round";

export function shape() {
	return new Shape();
}
export function round() {
	return new Round<Named>();
}
export function rounds(): Array<Round<Named>> {
	return [];
}
export function kind(): Kind {
	return Kind.Flat;
}
export function handler(): Handler {
	return () => {};
}
export function named(): Named | undefined {
	return undefined;
}
export function later() {
	return new Later();
}
export function main() {
	return new Main();
}
export function hammer(): Tools.Hammer {
	return { weight: 1 };
}
export function far(): Far {
	return { far: true };
}
export function farther(): Map<string, Farther> {
	return new Map();
}
