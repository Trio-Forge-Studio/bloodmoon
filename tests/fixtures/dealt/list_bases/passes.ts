import { Again, built } from "./held";

export function at<T extends Again>(of: T, key: keyof T) {
	return of[key];
}
export const passed = at(built(), 1);
