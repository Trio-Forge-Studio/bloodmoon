// Properties that assignments give a function by a name a constant holds.
const key = "fixed";
const place = 3;
declare const mark: unique symbol;
const names = { deep: "inner" } as const;

export function plain(n: number) { return n; }
plain[key] = 1;
plain[key] = "one";
plain[place] = "three";
plain[mark] = true;
plain[names.deep] = [1, 2].size();
const text: string = plain[place];
print(plain.fixed, text, plain[mark], plain.inner);

export const arrow = (a: string) => a;
arrow[key] = arrow("x");
const held: { fixed: string } = arrow;
print(held.fixed);
