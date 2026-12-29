// Which lines of the Luau come from which line of TypeScript. All lines count from 1.

/** From this line of the Luau on, the line of TypeScript it comes from, or 0 where none is known. */
export type Lines = readonly (readonly [luau: number, source: number])[];

/** The lines of the Luau, first and last, that come from the statement on `line` of the source or the nearest one above it. */
export function luauOf(lines: Lines, line: number, length: number): [first: number, last: number][] {
	const start = Math.max(0, ...lines.map(([, source]) => (source <= line ? source : 0)));
	if (start === 0) return [];
	return lines.flatMap(([first, source], i) => (source === start ? [[first, (lines[i + 1]?.[0] ?? length + 1) - 1]] : []));
}

/** The line of the source that `line` of the Luau comes from. */
export function sourceOf(lines: Lines, line: number): number | undefined {
	return lines.findLast(([first]) => first <= line)?.[1] || undefined;
}
