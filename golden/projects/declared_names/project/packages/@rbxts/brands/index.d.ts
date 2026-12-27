export type Entity<T = unknown> = number & {
	readonly nominal: unique symbol;
	readonly data: T;
};
export declare const mark: unique symbol;
declare const hidden: unique symbol;
export interface Marked {
	[mark]: number;
}
export declare function entity<T>(): Entity<T>;
export declare function marks(): typeof mark;
export declare function hides(): typeof hidden;
export {};
