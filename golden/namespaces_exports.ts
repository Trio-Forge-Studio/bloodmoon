// What roblox-ts makes of the names a namespace or a file cannot give away.
export namespace OnlyConstants {
	export const enum E {
		A = 1,
	}
}
export namespace Some {
	export const y = 1;
	export declare const there: number;
	export declare namespace Declared {
		const q: number;
	}
	export const enum Fixed {
		P,
	}
}
export declare namespace Gone {
	const a: number;
}
export namespace Types {
	export type T = number;
}
export namespace Changes {
	export let z = 1;
	export const step = () => z++;
}
export import kept = Some.y;
export import constant = Some.Fixed;
export import lost = Changes.z;
export namespace Again {
	export import lost = Changes.z;
	export import step = Changes.step;
	print(lost);
}
print(kept, OnlyConstants.E.A, constant.P);
