// Each of these is refused, whoever read what its type is built on.
import type { Either, Later, Perhaps } from "./rows";

export function perhaps(): Perhaps | undefined {
	return undefined;
}
export async function later(): Promise<Later> {
	return undefined!;
}
export function either(a: number): Either;
export function either(a: string): number;
export function either(a: number | string): any {
	return 1;
}
