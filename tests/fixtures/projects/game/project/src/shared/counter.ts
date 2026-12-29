export const count = 0;
let made = 0;
export function bump() {
	made++;
	return made;
}
export const step = 2;
export type Step = number;
export interface Named {
	name: string;
}
export default "counter";
