export interface OnStart {
	onStart(): void;
}
interface Mark {
	(target: defined, key?: string, descriptor?: defined): never;
	_flamework_Decorator: never;
}
/** @metadata flamework:implements flamework:parameters */
export declare const Service: ((options?: { order: number }) => Mark) & { _flamework_Parameters: never };
export declare namespace Modding {
	interface Generic<T, M> {
		_flamework_macro_generic: [T, M];
	}
	interface Caller<M> {
		_flamework_macro_caller: M;
	}
}
export declare namespace Reflect {
	function defineMetadata(target: object, key: string, value: unknown, property?: string): void;
	function decorate(target: object, id: string, decorator: unknown, args: unknown, property?: string, isStatic?: boolean): void;
}
