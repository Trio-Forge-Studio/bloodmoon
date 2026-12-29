// `indexOf` and `includes` with a second argument, where the search begins.
const list = [1, 2, 3, 1, 2];
print("written:", list.indexOf(1, 0), list.indexOf(1, 1), list.indexOf(1, 4), list.includes(3, 2), list.includes(3, 3));
print("from the end:", list.indexOf(2, -1), list.indexOf(3, -2), list.indexOf(1, -5), list.indexOf(1, -9), list.includes(1, -1));
print("beyond:", list.indexOf(1, 5), list.indexOf(1, 6), list.indexOf(1, 1e21), list.includes(2, 1e21), list.indexOf(1, -1e21));
print("nothing:", list.indexOf(1, undefined), list.includes(2, undefined));

const starts = [0, 1, 4, 5, 6, 2147483647, 2147483648, 1e21, math.huge, 0 / 0, 1.5, -0.5, -1, -1.5, -2, -5, -6, -1e21, -math.huge];
for (const start of starts) print(list.indexOf(1, start), list.indexOf(2, start), list.includes(3, start));

const maybe = (start?: number) => list.indexOf(2, start);
print("maybe:", maybe(), maybe(undefined), maybe(2), maybe(-1));

const after = (start: number) => list.indexOf(1, start + 1);
print("worked out:", after(-1), after(0), after(3), after(-3));

const asked = (name: string, value: number) => (print(name), value);
const fresh = () => (print("list"), [3, 4]);
print("in order:", fresh().indexOf(asked("value", 4), asked("start", -1)));

const empty: number[] = [];
print("empty:", empty.indexOf(1, -1), empty.includes(1, 0), empty.indexOf(1, starts[0]));

const at = (...values: [number, ...number[]]) => values;
print("spread:", list.indexOf(...at(1)), list.indexOf(...at(1, 1)), list.indexOf(...at(1, -1)));
let count = 0;
for (let i = list.indexOf(2); i !== -1; i = list.indexOf(2, i + 1)) count++;
print("each of them:", count);
export {};
