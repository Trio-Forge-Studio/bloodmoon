// The interface has a type parameter that the class it merges with does not name.
interface Parts<P = {}, S = {}, Extra = string> {
	extra?: Extra;
}

class Parts<P, S> {
	constructor(
		public props: P,
		public state: S,
	) {}

	set<K extends keyof S>(name: K, value: S[K]) {
		this.state[name] = value;
	}
}

class Counter extends Parts<{ step: number }, { count: number }> {
	add() {
		this.set("count", this.state.count + this.props.step);
		return this.state.count;
	}
}

export function counted() {
	const counter = new Counter({ step: 2 }, { count: 1 });
	counter.add();
	return counter.add();
}
