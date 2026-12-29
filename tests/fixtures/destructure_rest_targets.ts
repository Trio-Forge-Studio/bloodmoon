// The rest of a list, assigned: to a variable without a type it gives one, and one that has a type
// says what the parts are.

export function copied(list: string[]) {
    let copy;
    [...copy] = list;
    copy.push("end");
    return [list.size(), copy.size(), copy.join(" ")];
}

export function named() {
    let list: [string, number][];
    let head: string;
    [head, ...list] = ["q", ["a", 1], ["b", 2]];
    return list.map(([name, n]) => `${head}${name}${n}`);
}

export function known() {
    let handlers: ((n: number) => number)[];
    [...handlers] = [(n) => n * 2, (n) => n + 1];
    return handlers.reduce((n, run) => run(n), 5);
}

export function inside(o: { list: number[] }) {
    const kept: { list: (number | string)[] } = { list: [] };
    ({ list: [, ...kept.list] } = o);
    kept.list.push("x");
    return kept.list;
}

export function each(lists: string[][]) {
    let names;
    const out: string[] = [];
    for ([, ...names] of lists) out.push(names.join("+"));
    return out;
}

export function counted(n: number) {
    const parts: [string, number, boolean] = ["a", n, true];
    let count: number;
    let last: string | number | boolean;
    // roblox-ts reads a field of this name, which a list of Luau lacks.
    [, ...{ length: count }] = parts;
    [, ...[, last]] = parts;
    return [count === n, last].size() + `${last}`;
}
