// Writes through a cast take what the cast says, whatever the place holds.
let count = 1;
(count as number) = 2;
(count as number)++;
(count as number) += 3;
let [first] = [1];
[first as number] = [4];
({ first: first as number } = { first: first + 5 });
for ((count as number) of [6, 7]) print(count);
const box = { a: 1, b: "b" };
(box.a as unknown) = 2;
(box["a"] as number) += 2;
const kept = ((box.a as unknown) = 5);
declare const keys: Array<"a" | "b">;
for (const key of keys) (box[key] as unknown) = key;
let words: string | undefined;
(words as string | undefined) ??= "words";
print(count, first, box.a, box.b, kept, words);
