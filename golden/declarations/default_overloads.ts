// The overloads of a default export that has no name.
export default function (value: number): string;
export default function <T extends string>(value: T, other: number): T;
export default function (value: number | string, other?: number) {
	return `${value}${other}`;
}
