export class Round<T = number> {
	public held?: T;
}
export enum Kind {
	Flat,
	Deep,
}
export type Handler = (kind: Kind) => void;
export interface Named {
	name: string;
}
class Late {
	public late = true;
}
export { Late as Later };
export namespace Tools {
	export interface Hammer {
		weight: number;
	}
}
export default class Main {
	public main = 1;
}
