namespace Parts {
	export const one = 1;
	export let many = 2;
	export function get(n: number): string {
		return `${n}`;
	}
	export class Inner {
		n = 1;
	}
	export enum Kind {
		A,
		B,
	}
}
export = Parts;
