export type Unused = number;

export interface Limits {
	/** The least it can be. */
	readonly low?: number;
	readonly high?: number;
	[name: string]: number | undefined;
}

type Listener = (count: number, previous?: number) => void;

/** How much a counter moves by. */
export const step = 1;
export let pace = step;

export function setStep(by: number) {
	pace = by;
}

/**
 * Counts.
 *
 * ```ts
 * new Counter(1).add();
 * ```
 */
export default class Counter {
	static readonly NAME = "counter";
	private static made = 0;
	/** What it is at. */
	public count: number;
	protected readonly listeners = new Array<Listener>();
	private limits?: Limits;

	constructor(
		from: number,
		readonly owner = "nobody",
	) {
		this.count = from;
		Counter.made += 1;
	}

	/** Adds `by`, and says what it comes to. */
	add(by = step) {
		const before = this.count;
		this.count += by;
		this.listeners.forEach(listener => listener(this.count, before));
		return this.count;
	}

	connect(listener: Listener) {
		this.listeners.push(listener);
		return () => {
			this.count = 0;
		};
	}

	limit(limits: Limits): this {
		this.limits = limits;
		return this;
	}

	private clamp(value: number) {
		return math.clamp(value, this.limits?.low ?? 0, this.limits?.high ?? value);
	}

	static total() {
		return Counter.made;
	}
}
