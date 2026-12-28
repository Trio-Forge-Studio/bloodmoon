// A sum with `undefined` is an error in Luau, and NaN in JavaScript. So is joining it to a text, where
// JavaScript writes the word.
const list = [1, 2, 3];
const record: Record<string, number> = { a: 1 };
const [here, sum] = pcall(() => list[2] + 1);
print(here, sum);
const [added] = pcall(() => list[9] + 1);
print("list[9] + 1 ends:", added);
const [negated] = pcall(() => -record.b);
print("-record.b ends:", negated);
const [counted] = pcall(() => {
	record.c += 1;
});
print("record.c += 1 ends:", counted);
const texts = ["a"];
const [joined] = pcall(() => texts[9] + "b");
print('texts[9] + "b" ends:', joined);
print((list[9] ?? 0) + 1, record.a + 1);
print((texts[9] ?? "") + "b");
export {};
