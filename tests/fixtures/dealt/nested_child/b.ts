import type { Row, View } from "./a";
declare const child: Row<string[]>;
declare function pick(y: View<string[]>): number;
declare function pick(y: unknown): string;
export const b = pick(child) + 1;
