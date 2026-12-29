declare function rotate(m: number[], axis: number): number[] | undefined;
declare function rotateLater(m: number[], axis: number): Promise<number[]>;
declare function split(m: number[]): { left: number[]; right?: number[] };
declare function twice<T>(m: T): T;

export function steps(start?: number[]) {
	let matrix = start;
	if (matrix === undefined) return undefined;
	for (let axis = 0; axis < 3; axis += 1) {
		const rotated = rotate(matrix, axis);
		if (rotated === undefined) return undefined;
		matrix = rotated;
	}
	return matrix.size();
}

export async function awaited(start: number[] | undefined) {
	let matrix = start;
	if (!matrix) return 0;
	while (matrix.size() < 10) {
		const later = await rotateLater(matrix, 1);
		matrix = later;
	}
	return matrix.size();
}

export function patterns(start: number[] | undefined) {
	let matrix = start;
	if (!matrix) return 0;
	while (matrix.size() > 1) {
		const { left, right = left } = split(matrix);
		matrix = right;
	}
	return matrix.size();
}

export function casts(start: unknown) {
	let value = start as string | number;
	while (typeIs(value, "string")) {
		const later = (value + "a") as string | number;
		value = later;
	}
	return value;
}

declare function make(b: number): number;
export class Fields {
	private second = 1;
	private first = make(this.second);
	private third = make(this.fourth());
	fourth() {
		return this.third;
	}
}
