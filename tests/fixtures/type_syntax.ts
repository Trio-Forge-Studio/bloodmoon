type Kind = `plain`;
interface Gauge {
	get level(): number;
	set level(value: number);
	get top(): number;
}
type Pair = [left: number, right: string];

function assertNumber(value: unknown): asserts value is number {
	if (!typeIs(value, "number")) error("not a number");
}

function read(gauge: Gauge, list: readonly string[], value: unknown) {
	const kind: Kind = "plain";
	gauge.level += 1;
	const pair: Pair = [gauge.top, list[0]];
	assertNumber(value);
	return value + pair[0];
}

print(read);
export {};
