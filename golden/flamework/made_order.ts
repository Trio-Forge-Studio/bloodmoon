import { Flamework } from "@flamework/core";

// Two objects that one generic function returns: sorted by what stands for its type parameter, not by which was made first.
export function lit<T>(x: T) {
	return { made: x };
}
export function spread<T>(x: T) {
	return { ...{ a: 1 }, made: x };
}
export const firsts = [lit(1), lit("a"), spread(1), spread("a")];

export const isLit = Flamework.createGuard<ReturnType<typeof lit<string>> | ReturnType<typeof lit<number>>>();
export const isSpread = Flamework.createGuard<ReturnType<typeof spread<string>> | ReturnType<typeof spread<number>>>();
export const isEither = Flamework.createGuard<ReturnType<typeof lit<string>> | ReturnType<typeof lit<number>> | undefined>();
