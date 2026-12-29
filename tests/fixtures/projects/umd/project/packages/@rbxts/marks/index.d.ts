export as namespace Marks;
export interface Mark {
	text: string;
}
export const first: Mark;
export function mark(text: string): Mark;
