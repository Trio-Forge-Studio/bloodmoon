export let count = 0;
export let name: string | undefined;
export let size = 5;
export function add() {
	count++;
	return count;
}
let step = 1;
export { step as default };
export function double() {
	step *= 2;
}
