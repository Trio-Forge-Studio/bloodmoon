// A list with named fields beside its places. Only a place counts from 1 in Luau, a name stays as it is.
type Tagged = Omit<number[], "push"> & { tag?: number };
const list = [1, 2, 3];
const tagged: Tagged = list;
tagged.tag = 7;
print(tagged["tag"], tagged[0], tagged["0"]);
const key = "tag";
tagged[key] = 8;
tagged["tag"] += 1;
print(tagged[key], tagged.tag);
const { ["tag"]: held, tag, 0: first, "1": second } = tagged;
print(held, tag, first, second);
const plain: number[] & { tag?: number } = [4, 5];
plain["tag"] = 6;
print(plain["tag"], plain[1], plain?.["tag"]);
function named<K extends "tag">(of: Tagged, k: K) {
	return of[k];
}
print(named(tagged, "tag"));

// A key that can be either is asked when the program runs.
function either(of: Tagged, k: number | "tag") {
	return of[k];
}
print(either(tagged, 1), either(tagged, "tag"));
let turns = 0;
function turn(): number | "tag" {
	turns++;
	return turns % 2 === 0 ? "tag" : 2;
}
print(tagged[turn()], tagged[turn()], turns);
const keys: { k: "0" | "1" | "tag" } = { k: "1" };
print(tagged[keys.k]);
keys.k = "tag";
print(tagged[keys.k]);
const spelled: { k: `${number}` | "tag" } = { k: "0" };
print(tagged[spelled.k]);
function place(of: Tagged, k: `${number}`) {
	return of[k];
}
print(place(tagged, "1"));
tagged[turn()] = 30;
tagged[turn()] = 40;
print(list[2], tagged.tag, turns);
const { [turn()]: taken } = tagged;
print(taken);

// A list only as a whole: neither of the two has all that one has.
type List = Omit<number[], "push">;
const numbers = [1, 2, 3];
const whole: Omit<List, "join"> & Pick<List, "join"> = numbers;
numbers[0] = 9;
print(whole[0], whole.size());
for (let i = 0; i < whole.size(); i++) print(whole[i]);
whole[1] = 10;
print(numbers[1]);

// Copied into an object, a list keeps its places.
const copied: List = { ...whole };
const more: List & { name: string } = { ...whole, name: "more" };
print(copied[0], more[1], more.name);
export {};
