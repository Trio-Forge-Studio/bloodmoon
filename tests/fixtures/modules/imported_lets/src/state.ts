export let count = 0;
export let name: string | undefined;
export let player: { name: string; score: number } | undefined;
export let onHit: (by: number) => string = by => `hit ${by}`;
export let Weapon = class {
	kind = "none";
};
export const limit = 3;
let hidden = 10;
export { hidden as shown, count as "a count" };

export function add() {
	count++;
	hidden--;
	return count;
}
export function init(given: string) {
	name = given;
	player = { name: given, score: 1 };
	onHit = by => `${given} hits ${by}`;
	Weapon = class {
		kind = "sword";
	};
}
