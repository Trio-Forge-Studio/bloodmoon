// A type that comes to one long union many times over.
type Digit = 1 | 2 | 3 | 4;
type Key = `${Digit}${Digit}${Digit}`;
type Wide<N extends unknown[], I, J = never> = N extends { length: 6 }
	? [I, J]
	: { [J2 in Key]: Wide<[...N, 0], I, J2> }[Key];
const wide: Wide<[0, 0, 0], "a"> = ["a", "123"];

print(wide);

export {};
