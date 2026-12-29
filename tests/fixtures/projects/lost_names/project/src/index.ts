import { Deep, Filled, Held, Known, Lost, Part, box, held, lost, make, same } from "./types";
export function names(a: Lost, b: Deep, c: Known, d: Filled, e: Part) {
	print(a === 1, b === 1, c === 1, d === 1, e === "a");
}
export function lists(list: Held) {
	print(list[0] === 1, list.filter(x => x === 1).size());
	for (const item of list) print(item === 1);
}
print(lost === 1, box.lost === 1, box.list[0] === 1, box.pair[0] === 1, box[1] === 1);
print(box.method(1) === 1, make() === 1, same(lost) === 1, held.size());
const kept = lost;
print(kept === 1);
