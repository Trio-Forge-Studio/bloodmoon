// A `(` in the next line would read as a call of what a statement ends with, which Luau refuses.
interface Held { z: number }
const made: Held = { z: 0 };
const list = [5, 6, 7];
function held(): Held {
	return made;
}
let turns = 0;
do {
	turns++;
} while (turns < 2);
(held() as Held).z = 1;
let isOver = false;
do {
	isOver = true;
} while (!isOver);
// A comment between them
(held()).z += 1;
do {} while (turns > 5);
(held()).z += 1;

// The parentheses that Luau needs and TypeScript does not
const isFull = !list.isEmpty();
(held()).z += 1;
let at = 2 * list.indexOf(6);
(held()).z += 1;
at = -list.indexOf(7);
(held()).z += 1;
const either = isFull ? 1 : 10 - list.indexOf(6);
(held()).z += 1;
print(turns, isOver, isFull, at, either, made.z);

// Nothing to keep apart
at -= list.indexOf(6);
(held()).z += 1;
do {} while (false);
(held()).z += 1;
const last = list.size();
(held()).z += 1;
print(at, last, made.z);
