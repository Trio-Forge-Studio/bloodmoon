// Classes with an index signature by symbol, and members that symbols name.
declare const one: unique symbol;
declare const two: unique symbol;
declare const some: symbol;
declare const either: typeof one | typeof two;
declare const loose: symbol | string;

export class Handlers {
	[key: symbol]: (by: number) => number;
	[one](by: number) { return by + 1; }
	[some] = (by: number) => by * 2;
	run(by: number) { return this[one](by) + this[some](by); }
}

export class Fixed {
	static [key: symbol]: number | (() => number);
	static [one]() { return 5; }
	static [some] = 7;
	static sum() { return this[one]() + 1; }
}

export class Several {
	[key: symbol]: string;
	[either] = "either";
	[loose] = "loose";
	length() { return this[either].size(); }
}

export class Alone {
	[either]() { return [1, 2, 3]; }
	count() { return this[either]().size(); }
}

// What the interface says by symbol is the class's too.
export interface Merged { [key: symbol]: number[]; }
export class Merged {
	[one] = [1, 2];
	add(value: number) {
		this[two] = [value];
		this[two].push(this[one][0]);
		return this[two].size();
	}
}

export function use() {
	const handlers = new Handlers();
	print(handlers.run(3), handlers[one](1), handlers[some](4));
	print(Fixed.sum(), Fixed[one](), Fixed[some]);
	const several = new Several();
	print(several.length(), several[either], several[loose as symbol]);
	print(new Alone().count(), new Merged().add(4));
}
