declare namespace Hidden {
	interface Thing<T> {
		value: T;
	}
	namespace Deep {
		interface Other {
			b: 1;
		}
		enum Kind {
			A,
			B,
		}
	}
}
export declare namespace Shown {
	interface Thing {
		value: 1;
	}
}
export declare function thing<T>(value: T): Hidden.Thing<T>;
export declare function other(): Hidden.Deep.Other;
export declare function kind(): Hidden.Deep.Kind;
export declare function shown(): Shown.Thing;
export {};
