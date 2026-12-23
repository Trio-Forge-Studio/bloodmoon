declare const text: string & { readonly [n: number]: string };
declare const digits: `${number}`;
declare const either: number | `${number}`;
declare const maybe: number | `${number}` | undefined;
declare const list: string[];
declare const pair: [number, string];
declare const table: { [n: number]: string; [other: string]: string | number };
declare const get: () => `${number}`;

export {};

print(text[digits], text[either], text[get()]);
print(list[digits], list[either], pair[digits], table[digits], table[either]);
print(text?.[digits], list?.[digits]);
if (maybe !== undefined) print(text[maybe], list[maybe]);
list[digits] = "x";
