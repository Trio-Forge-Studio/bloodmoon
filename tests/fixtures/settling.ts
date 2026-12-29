// A class with a method `then` is a promise for TypeScript, and a class can extend one of several.

interface Named {
	name: string;
}
class Base {
	x = 1;
}
class Other implements Named {
	name = "other";
}
class Later {
	then(done: (value: number) => void) {
		done(1);
	}
}

async function waits(later: Later) {
	const got: number = await later;
	return got + 1;
}
const kept = async (later: Later | string) => {
	const got: number | string = await later;
	return typeIs(got, "number");
};

const either: (new () => Base) | (new () => Named) = Base;
class Third extends either {
	own = 3;
}

const pair = <const>["a", 1];
const one: "a" = pair[0];
const nested = <const>{ list: [1, 2] };

export function run(numbers: number[]) {
	for (var i of numbers) {
		print(i);
	}
	print(new Third().own, one, nested.list[1], pair[1]);
}
