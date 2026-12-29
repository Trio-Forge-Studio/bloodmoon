// What roblox-ts lets through of methods read as values: behind a cast, and renamed in a pattern.

interface Named {
	name: string;
	greet(): string;
	size: () => number;
	inner: { greet(): string };
}

const named: Named = {
	name: "Ada",
	greet() {
		return `I am ${this.name}`;
	},
	size: () => 3,
	inner: {
		greet() {
			return "inner";
		},
	},
};

const both = {
	hello() {
		return "both";
	},
} as { hello(): string } & { hello: () => string };

export function casts() {
	return [typeIs(named.greet as unknown, "function"), typeIs(named["greet"] as unknown, "function"), (named.greet as unknown) !== undefined];
}

export function renamed() {
	const { greet: greeting, size: measure } = named;
	const {
		inner: { greet: inside },
	} = named;
	const { ["greet"]: keyed } = named;
	return [typeIs(greeting, "function"), measure() === 3, typeIs(inside, "function"), typeIs(keyed, "function")];
}

export function called() {
	return [both.hello(), named.greet(), named.inner.greet()];
}
