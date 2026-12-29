import type { Nothing, Row } from "./rows";

export const pass = (from: () => Row) => {
	const row = from();
	return row;
};
export const is = (value: Nothing) => (value ? "yes" : "no");
