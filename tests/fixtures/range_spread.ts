// The ends of a `$range` as a tuple.
const ends = [1, 3] as const;
for (const x of $range(...ends)) print("both", x);
for (const x of $range(...([5, 1, -2] as const))) print("all three", x);
for (const x of $range(1, ...([5, 3] as const))) print("the last two", x);
for (const x of $range(...ends, 2)) print("the first two", x);
const some: [number, number, number?] = [1, 2];
for (const x of $range(...some)) print("no step", x);
const none: [] = [];
for (const x of $range(3, 4, ...none)) print("nothing", x);
const said = (name: string, value: number) => (print(name), value);
const pair = (): [number, number] => (print("pair"), [2, 1]);
for (const x of $range(said("start", 2), ...pair())) print("in order", x);
for (const x of $range(...pair(), said("step", -1))) print("in order", x);
let from = 1;
const moved = (): [number] => ((from = 5), [2]);
for (const x of $range(from, ...moved())) print("read before", x);
// Of any length: what comes after the last argument is not asked for.
const open = (...values: [number, ...number[]]) => values;
for (const x of $range(0, ...open(2))) print("open, no step", x);
for (const x of $range(0, ...open(6, 3))) print("open, a step", x);
for (const x of $range(6, ...open(0, -3, 9))) print("open, one too many", x);
export {};
