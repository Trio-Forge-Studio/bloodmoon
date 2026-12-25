// rules: prefer-const
// fixes differ: ESLint counts a pattern inside of another as one name, and writes `const` before one that something writes to later.
declare const o: { c: { d: number; e: number } };
declare const list: Array<Array<number>>;
export let { c: { d, e } } = o, f = 1;
f = 2;
export let [[g, h]] = list, i = 1;
i += 1;
export let j = 1;
