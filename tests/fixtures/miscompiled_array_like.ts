// An `ArrayLike` is read at the place that is written, and a list begins at 1 in Luau.
const list = [1, 2, 3];
const like: ArrayLike<number> = list;
let at = 1;
print(like[0], like[at]);
print(like[like.size() - 1]);
print(list[0], list[at], list[list.size() - 1], like.size());
// Nor is there anything left here that only a list has.
const bare: Pick<number[], number> = list;
print(bare[0], bare[at]);
export {};
