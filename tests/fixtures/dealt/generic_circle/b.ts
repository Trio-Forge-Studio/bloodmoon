import type { Group } from "./a";
declare const group: Group<number>;
declare function label(x: Group<string>): number;
declare function label(x: unknown): string;
export const result = label(group) + 1;
