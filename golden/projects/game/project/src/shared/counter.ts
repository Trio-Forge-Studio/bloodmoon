export let count = 0;
export function bump() {
	count++;
	return count;
}
export const step = 2;
export type Step = number;
export interface Named {
	name: string;
}
export default "counter";
