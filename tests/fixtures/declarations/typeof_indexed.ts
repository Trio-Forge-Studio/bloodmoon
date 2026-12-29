// `typeof x[number]` keeps the parentheses it is written with, or without.
const buttons = ["left", "right"] as const;
export const isButton = (value: unknown): value is typeof buttons[number] => buttons.some(b => b === value);
export const isButton2 = (value: unknown): value is (typeof buttons)[number] => buttons.some(b => b === value);
export const first = (): typeof buttons[0] => buttons[0];
export const second = (): (typeof buttons)[1] => buttons[1];
export function pick(at: typeof buttons[number], other: (typeof buttons)[number]): (typeof buttons)[number] {
	return at === other ? at : other;
}
export type Button = typeof buttons[number];
export type Button2 = (typeof buttons)[number];
export const lists = (list: typeof buttons[number][], more: Array<typeof buttons[0]>): typeof buttons[0][] => more;
export const all = (list: typeof buttons[]): typeof buttons[] => list;
export type All = typeof buttons[];
export class Pad {
	at: typeof buttons[number] = "left";
	isAt(value: unknown): value is typeof buttons[number] {
		return value === this.at;
	}
	static make = (at: typeof buttons[number]): { at: typeof buttons[number] } => ({ at });
}
export const nested = { is: (value: unknown): value is typeof buttons[number] => buttons.some(b => b === value) };
export let made = isButton;
