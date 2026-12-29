// `join` without a text puts a comma between the entries, as in JavaScript.
const numbers = [2, 3];
const texts = ["a", "b", "c"];
print(numbers.join(), texts.join(undefined), [true, false].join(), [1].join(), ([] as number[]).join());

// A text that is given stays.
print(numbers.join(", "), numbers.join(""), texts.join("-"));

function between(separator: string | undefined, optional?: string) {
	return [numbers.join(separator), texts.join(optional)];
}
const [first, second] = [between(undefined), between("+", "")];
print(first[0], first[1]);
print(second[0], second[1]);

let asked = 0;
function separator(): string | undefined {
	asked++;
	return asked === 1 ? undefined : "/";
}
print(numbers.join(separator()), numbers.join(separator()), asked);

const bar: [string] = ["|"];
const unsaid: [string?] = [];
print(numbers.join(...bar), numbers.join(...unsaid));

function generic<T extends readonly string[]>(list: T) {
	return list.join();
}
function entries<T extends defined>(list: Array<T>) {
	return list.join();
}
function either(list: string[] | number[] | boolean[]) {
	return list.join();
}
function byParameter<S extends string | undefined>(separator: S) {
	return numbers.join(separator);
}
const fixed: ReadonlyArray<number> = numbers;
const pair: [string, number] = ["x", 1];
print(generic(texts), entries([true, false]), entries(numbers));
print(either(texts), either(numbers), either([true]));
print(byParameter(undefined), byParameter(";"), fixed.join(), pair.join());

function maybe(list: string[] | undefined, other: number[] | undefined) {
	return [list?.join(), other?.join(undefined)];
}
const [left, right] = maybe(texts, numbers);
const [missing] = maybe(undefined, undefined);
print(left, right, missing);

print(numbers["join"](), `${texts.join()}`, `list: ${numbers.join()}`);
print(numbers.join().split(",").size(), "x,y".split(",").join() === "x,y");
