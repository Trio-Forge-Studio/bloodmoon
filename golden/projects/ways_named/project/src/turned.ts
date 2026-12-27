// The same where the other module imports first, and lists it by another name.
import * as t from "./turning";

export class Turned {
	itself() {
		return Turned;
	}
}
export default class {
	static itself() {
		return this;
	}
}
export const two = () => t.two;
