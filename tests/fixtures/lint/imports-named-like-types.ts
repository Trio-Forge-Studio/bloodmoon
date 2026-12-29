// rules: @typescript-eslint/no-unused-vars, unused-imports/no-unused-imports, @typescript-eslint/consistent-type-imports
import { t as number } from "@rbxts/t";
import type { t as string } from "@rbxts/t";
import { t as unknown } from "@rbxts/t";
import type { t as defined } from "@rbxts/t";
export function f(a: number, b: string, c: Array<unknown>, d: defined): string { return b.rep(a + c.size()) + tostring(d); }
export const g = unknown;
