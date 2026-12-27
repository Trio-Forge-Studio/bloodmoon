// Its own class by a module that passes it on.
import * as t from "./back";

export class Own {
	a = 1;
}
export const made = () => new Own();
export const own = () => Own;
export const two = () => t.two;
