export const fixed = 4;
export const count = 1;
let steps = 0;
let label = "a";
export { label };
export class Kept {
	step() {
		steps += 1;
		return steps;
	}
}
export function reset() {
	steps = 0;
	label += "b";
	return [fixed, label];
}
export default fixed;
export * from "./first";
