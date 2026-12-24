class Box<T> {
	static nested?: typeof Box = Box;
	constructor(readonly value: T) {}
}

export function build(maybe?: typeof Box<number>) {
	const known: { box?: typeof Box; all: Array<typeof Box> } = { box: Box, all: [Box] };
	const first = new (maybe ?? Box<number>)(1);
	const second = new known.box!(2);
	const third = new known.box!.nested!("a").value;
	const fourth = new known.all[0]!<number>(3);
	print(first.value + second.value, third.upper(), fourth.value + 1);
	return maybe !== undefined;
}

export function again(make: { box?: typeof Box }) {
	return make.box ? new make.box!(4).value + 1 : 0;
}
