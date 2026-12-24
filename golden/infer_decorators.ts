// Type arguments of decorators that follow from what they stand on.

const shown = new Array<string>();
function traced<A extends unknown[] = unknown[], R = void>(show: (name: string, ...args: A) => string) {
	return (target: object, name: string, descriptor: TypedPropertyDescriptor<(this: unknown, ...args: A) => R>) => {
		shown.push(name);
	};
}
function named<K extends string>(tell: (key: K) => void) {
	return (_target: object, key: K) => {
		tell(key);
	};
}
function made<T extends object>(tell: (ctor: new () => T) => void) {
	return (ctor: new () => T) => {
		tell(ctor);
	};
}

@made((ctor) => print(new ctor().width))
class Tool {
	@named((key) => print(key))
	width = 3;

	@traced((name, by, unit) => `${name} ${by + 1} ${unit.size()}`)
	grow(by: number, unit: string) {
		return by * 2;
	}
}

export { Tool, shown };
