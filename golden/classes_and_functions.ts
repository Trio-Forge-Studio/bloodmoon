function make(n: number) {
	return n + 1;
}
declare class make {
	static readonly size: number;
	value: number;
}
print(make(1));
const { size } = make;
print(size);

declare function outer(): string;
declare class outer {
	held: number;
}
print(outer(), new outer().held);

namespace Tools {
	export function build() {
		return 1;
	}
	export declare class build {
		done: boolean;
	}
}
print(Tools.build());

export {};
