// The overloads of a default export that has no name.
export default function (value: number): string;
export default function (value: string, other: number): number;
export default function (value: number | string, other?: number): string | number {
	return typeIs(value, "number") ? `${value}` : value.size() + (other ?? 0);
}
