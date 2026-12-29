// What a `forEach` takes out and puts back: JavaScript comes to it again, since it stands at the end then.
const tags = new Set(["red"]);
let visits = 0;
tags.forEach(tag => {
	visits++;
	if (visits > 1) return;
	tags.delete(tag);
	tags.add(tag);
});
print("a set:", visits);
const scores = new Map([["red", 1]]);
visits = 0;
scores.forEach((score, name) => {
	visits++;
	if (visits > 1) return;
	scores.delete(name);
	scores.set(name, score);
});
print("a map:", visits);
export {};
