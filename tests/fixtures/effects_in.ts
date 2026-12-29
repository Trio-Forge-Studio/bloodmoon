// The left side of `in` runs before the right one. In Luau's `right[left]` it is the other way round.
interface Fruit {
	apple?: number;
	pear?: number;
}
const step = <T>(name: string, value: T) => {
	print("step", name);
	return value;
};
const fruit: Fruit = { apple: 1 };
print(step("left", "apple") in step("right", fruit));
print(step("left", "pear") in fruit, "apple" in step("right", fruit));

// The right side changes what the left one is.
let key: "apple" | "pear" = "apple";
const turned = () => {
	key = "pear";
	return fruit;
};
print(key in turned(), key);

// The left side changes what the right one is.
const box = { held: fruit };
const emptied = () => {
	box.held = { pear: 2 };
	return "apple";
};
print(emptied() in box.held);
let held = fruit;
const swapped = () => {
	held = { pear: 3 };
	return "apple";
};
print(swapped() in held);

// Where a statement comes first, and in a condition.
let at = 0;
const list = [4, 5];
print(at++ in list, at++ in list, at++ in list, at);
print(at > 9 && step("never", "apple") in step("never", fruit));
if (at === 3 && step("left", "apple") in step("right", fruit)) print("there");
while (step("turn", `${at}`) in step("numbers", { "3": 1, "4": 1 } as { [name: string]: number })) at++;
print(at);

// Each call of `math.random` moves on what the next one gives.
const boxes = [{ 0: "none" }, { 1: "one" }] as { [n: number]: string }[];
print(math.random(1) in boxes[math.random(1)]);

// Nobody can see the order of these.
const name = "pear";
print(name in fruit, `ap${"ple"}` in fruit, name in box.held);
const wanted = { name: "pear", at: 2 };
print(wanted.name in box.held, key in box.held, `${wanted.name}` in held, (wanted.at & 2) in { 2: "two" });
export {};
