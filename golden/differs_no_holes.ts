// A list of Luau ends where nothing follows. JavaScript also counts places that hold `undefined`.
const nothing = undefined as number | undefined;
const made = new Array<number>(3);
const ending = [1, 2, nothing];
print("made for three:", made.size());
print("ending in nothing:", ending.size());
made[0] = 5;
print("filled:", made.size(), made[0]);
print("filled as it is made:", new Array<number>(3, 0).size());
const short = [1];
short[5] = 3;
print("written far behind the end:", short.size(), short[5]);
const count = (...rest: Array<number | undefined>) => rest.size();
print("given nothing last:", count(1, nothing));
export {};
