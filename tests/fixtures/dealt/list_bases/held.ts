// A list by its base alone, which only what is asked of it in this file reads.
export interface Built extends Omit<number[], "join"> {
	kind?: string;
}
export interface Again extends Built {}
export function built(): Again {
	return [7, 9];
}
export const second = built()[1];
