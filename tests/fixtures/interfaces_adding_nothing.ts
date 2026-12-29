// An interface that adds nothing to a type written in place is taken where an index signature is
// asked for.
type Size = "small" | "large";
interface Fonts extends Partial<Record<Size, number>> {}
interface Theme {
	name: string;
	fonts: Fonts;
}
interface Sheet {
	fonts: { [size: string]: number };
}
type Corner = { x: number; y: number };
interface Point extends Corner {}

const theme: Theme = { name: "dark", fonts: { small: 1, large: 2 } };
const origin: Point = { x: 3, y: 4 };

function fontOf(sheet: Sheet, size: string) {
	return sheet.fonts[size] ?? 0;
}
function total(values: { [name: string]: number }) {
	let sum = 0;
	for (const [, value] of pairs(values)) sum += value as number;
	return sum;
}
export function read() {
	return [fontOf(theme, "small"), fontOf(theme, "large"), total(origin), total(theme.fonts as { [name: string]: number })];
}
