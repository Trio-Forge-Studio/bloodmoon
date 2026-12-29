export const fixed = 4;
export const count = 1;
let steps = 0;
const label = "a";
let tail = "";
export { label };
export class Kept {
	step() {
		steps += 1;
		return steps;
	}
}
export function reset() {
	steps = 0;
	tail += "b";
	return [fixed, tail];
}
export default fixed;
export * from "./first";
