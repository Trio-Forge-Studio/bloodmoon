import { one } from "./lib";
export { two } from "./lib";
export const list = [...[one], ...[2]];
export const { a, ...rest } = { a: 1, b: 2 };
export async function later() {
	return { ...rest };
}
