// A statement that begins with `(` behind a `do` loop: Luau can't tell it from a call of what the loop asks, and doesn't load the file.
const box = { n: 0 };
const given = () => box;
let turns = 0;
do {
	turns++;
} while (turns < 3);
(given()).n = turns;
print(box.n);
export {};
