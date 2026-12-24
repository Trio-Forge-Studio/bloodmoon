import { clampTo, Side, START } from "../../../common/src";

export interface Counted {
	readonly count: number;
	side: Side;
}

export class Counter implements Counted {
	public count = START;
	public side = Side.Right;

	public add(by = 1) {
		this.count = clampTo(this.count + by);
		return this;
	}
}
