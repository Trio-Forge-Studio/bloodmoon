export const step = 1;
export interface Thing {
	size: number;
	run(): void;
}
declare global {
	namespace JSX {
		interface IntrinsicElements {
			frame: { size?: number };
		}
	}
}
export declare function make(...given: Array<unknown>): unknown;
