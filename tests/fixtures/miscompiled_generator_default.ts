// The defaults of a generator's parameters: JavaScript works them out at the call.
let rolls = 0;
function* loot(id = ++rolls) {
	yield id;
}
const first = loot();
print("after the call:", rolls);
const second = loot();
print("the second, asked first:", second.next().value);
print("the first:", first.next().value);
export {};
