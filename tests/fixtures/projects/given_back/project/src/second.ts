export const fixed = 4;
export let count = 1;
let label = "a";
export { label };
export class Kept {
	step() {
		count += 1;
		return count;
	}
}
export function reset() {
	count = 0;
	label += "b";
	return [fixed, label];
}
export default fixed;
export * from "./first";
