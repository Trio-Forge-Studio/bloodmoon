// What must be kept in a variable before the arguments of a call, or of a macro, run.
interface Box {
	value: number;
	items: number[];
	get(n: number): number;
	inner: Box;
}
declare function use(...values: unknown[]): void;
declare function make(): Box;
declare function list(): number[];
declare function maybe(): number | undefined;
declare const parts: CFrame[];
declare const part: CFrame;
declare const at: Vector3;

const double = (n: number) => n * 2;
function triple(n: number) {
	return n * 3;
}
let total = 0;
function count(n: number) {
	total += n;
	return total;
}

function locals(box: Box, i: number) {
	let n = 1;
	use(n, n++, n);
	use(box.value, i++);
	use(box.value, box.get(1), i);
	use(double(i), i++);
	use(triple(i), i++);
	use(count(i), i++);
	use(total, count(1));
	use(math.floor(i), i++);
	use(math.max(i, 1), i++);
	use(math.clamp(i, 1, 2), i++);
	use(math.random(), i++);
	use([i], i++);
	use(i === n, i++);
	use(box === box.inner, i++);
	use(`${i}`, i++);
	use(`${box.value}`, i++);
	return n;
}

function captured(box: Box) {
	let shared = 1;
	const bump = () => {
		shared += 1;
		return shared;
	};
	use(shared, bump());
	use(shared, bump(), total);
	use(shared, shared++);
	let read = 1;
	const peek = () => read;
	use(read, peek());
	read = 2;
	return bump() + peek();
}

function calls(box: Box, i: number) {
	box.get(i++);
	box.inner.get(i++);
	make().get(i++);
	make().inner.get(maybe() ?? 1);
	part.Lerp(part, i++);
	part.Inverse().Lerp(part, i++);
	part["Lerp"](part, i++);
	parts[i].Lerp(part, i++);
	use(part.Position, at.X, i++);

	let callee = double;
	callee(i++);
	let target = box;
	target.get(count(1));
	target = make();
	target["get"](i++);
	const key: "get" = "get";
	target[key](i++);
	return target;
}

export function macros(numbers: number[], i: number) {
	numbers.push(i, i++, i);
	list().push(i++);
	list().push();
	list().size();
	use(numbers.indexOf(i++));
	use(numbers.includes(i, i++));
	use(list().map(n => n + i++));
	use(numbers.map(double));
	use(list().join(", "));
	use("abc".sub(i, i++));
	use(typeIs(numbers[i++], "string"), typeIs(maybe(), "number"));
	use(typeOf(maybe()));
	use(identity(i++), identity<number | undefined>(maybe()));
	assert(maybe(), "missing");
	assert(i++ > 1, `${i}`);
	numbers.remove(i++);
	numbers.insert(i, i++);
	numbers.unshift(i, i++);
	return numbers.pop();
}

function chains(box: Box | undefined, i: number) {
	use(box?.value, i++);
	use(box?.get(i++));
	use(box?.inner.get(i++));
	use(box?.items[i++]);
	box?.get(i);
	box?.items.push(i++);
	box?.items.size();
	const first = box?.items[0];
	return first;
}
print(locals, captured, calls, macros, chains, parts);
