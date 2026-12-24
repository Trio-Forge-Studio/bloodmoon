// 3207: a pattern in `export let`.
declare function pair(): LuaTuple<[number, string]>;
declare const o: { a: number; b: { c: string }; d?: number };
declare const xs: Array<number>;
export let [one, two] = [1, 2];
export let [three, , four = 4] = xs;
export let [five, six] = pair();
export let { a, b: { c }, d = 3 } = o;
export let [[seven], { a: eight }] = [xs, o];
export let [] = xs;
export const [nine, ten] = pair();
export let lone = 1;
one++;
five = 3;
[two, six] = [3, "s"];
({ a, d = 2 } = o);
print(one, two, three, four, five, six, a, c, d, seven, eight, nine, ten, lone);
