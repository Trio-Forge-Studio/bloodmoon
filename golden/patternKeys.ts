// Members named by an index signature for a pattern, and by renaming keys to one.

type Scores = { [key: `${string}/${string}`]: number };
type Maps = { readonly [K in string]: Record<string, number> };
type Flat<T extends Maps> = {
	readonly [K in keyof T as `${string & K}/${string & keyof T[K]}`]: T[K][Extract<keyof T[K], string>];
};

export function flatten(maps: Maps) {
	const out = {} as Writable<Flat<Maps>>;
	for (const [name, map] of pairs(maps)) {
		for (const [key, value] of pairs(map)) {
			out[`${name}/${key}`] = value + 1;
		}
	}
	return out;
}

export function read(scores: Scores, name: string) {
	const { "a/b": first } = scores;
	return [first, scores["a/c"], scores[`${name}/d`] + 1];
}

const some = {} as Flat<{ x: { y: number }; w: { z: number } }>;
export const both = [some["x/y"], some["w/z"]];
