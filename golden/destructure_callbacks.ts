// Patterns with defaults as the parameters of callbacks, which take their types from where they stand.

interface Item {
    id: number;
    name: string;
    pos?: { x: number; y: number };
    tags: string[];
}

function apply<T, U>(value: T, map: (value: T) => U): U {
    return map(value);
}
function pick<S, R>(state: S, from: (state: S) => R): R {
    return from(state);
}

const items: Item[] = [
    { id: 1, name: "a", tags: ["x"] },
    { id: 2, name: "b", pos: { x: 3, y: 4 }, tags: [] },
];

export const names = items.map(({ id, name } = { id: 0, name: "none", tags: [] }) => `${id}${name}`);
export const sums = items.map(({ pos: { x, y } = { x: 0, y: 0 } }) => x + y);
export const firsts = items.map(({ tags: [first = "none"] }) => first);
export const total = items.reduce((sum, { id }) => sum + id, 0);

export const pair: (list: number[]) => number = ([a, b] = [1]) => a + (b ?? 10);
export const known: (at?: { x: number; y?: number }) => number = ({ x, y = x } = { x: 2 }) => x * y;
export const nested: (o: { a?: { b: number } }) => number = ({ a: { b } = { b: 5 } }) => b;
export const handlers: Record<string, (e: { damage: number; by?: string }) => string> = {
    hit: ({ damage, by = "nobody" }) => `${damage} ${by}`,
    miss: ({ by = "?" } = { damage: 0 }) => by,
};

export function chosen(state: { ui: { open: boolean }; data?: { coins: number } }) {
    const coins = pick(state, ({ data: { coins } = { coins: 0 } }) => coins);
    const open = pick(state, ({ ui: { open } }) => open);
    return apply([coins, open] as const, ([count, shown]) => (shown ? count : -1));
}
