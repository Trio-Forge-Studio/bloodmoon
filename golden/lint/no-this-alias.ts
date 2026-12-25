// rules: @typescript-eslint/no-this-alias
declare function use(...args: Array<unknown>): number;

export class Plain {
	x = 1;
	list: Array<Plain> = [];

	reported(this: Plain) {
		const me = this;
		let typed: Plain = this;
		var old = this, one = 1, other = (this);
		let late: Plain;
		late = this;
		(late) = this;
		late = (this);
		late ??= this;
		if ((late = this)) use(late);
		for (const that = this; one < 2; one++) use(that);
		use((late = this), () => { const inner = this; return inner; });
		const { a } = { a: (late = this) };
		return [me, typed, old, other, a];
	}

	left(this: Plain, given: Plain = this) {
		const { x } = this;
		const { x: y, list: [first = this] }: Plain = this;
		const [z = this] = this.list;
		const as_ = this as Plain;
		const sure = this!;
		const field = this.x;
		const both = [this, { me: this }];
		const maybe = given ?? this;
		let late: Plain;
		[late = this] = this.list;
		({ late = this } = { late: this });
		({ a: late = this } = { a: this });
		({ x: this.x } = this);
		this.list[0] = this;
		(late as Plain) = this;
		for ([late = this] of [this.list]) {}
		return () => use(this, x, y, z, first, as_, sure, field, both, maybe, late);
	}
}
