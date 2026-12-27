// The same as namespaces_exports_lost for what is no class: roblox-ts exports a `const` or an enum behind the first statement of its
// name, and a namespace that only holds types is one. A function is exported behind itself wherever it stands, a `let` lives in
// the table, and a file exports all at its end.
namespace Const {
	export namespace C {
		export type Id = number;
	}
	export const before = 1;
	export const C: C.Id = 2,
		beside = 3;
	export const after = C + beside;
}
namespace Let {
	export namespace C {
		export type Id = number;
	}
	export let C: C.Id = 2;
	C += 1;
}
namespace Pattern {
	export namespace C {
		export type Id = number;
	}
	export namespace D {
		export type Id = number;
	}
	export const [C, other] = [2 as C.Id, 3];
	export const {
		held: { D = 4 },
	} = { held: { D: undefined as D.Id | undefined } };
}
namespace Func {
	export namespace C {
		export type Id = number;
	}
	export function C(): C.Id {
		return 2;
	}
}
namespace Two {
	export namespace C {
		export type Id = number;
	}
	export namespace C {
		export interface Other {
			id: Id;
		}
	}
	export const C: C.Other = { id: 2 };
}
namespace Behind {
	export const C: C.Id = 2;
	export namespace C {
		export type Id = number;
	}
}
namespace Between {
	export namespace C {
		export type Id = number;
	}
	export const C: C.Other = 2;
	export namespace C {
		export type Other = Id;
	}
}
namespace Enumerated {
	export namespace C {
		export type Id = number;
	}
	export enum C {
		One,
	}
}
namespace Declared {
	export interface C {
		id: number;
	}
	export declare namespace C {
		export type Id = number;
	}
	export const C: C.Id = 2;
}
namespace Apart {
	export namespace C {
		export type Id = number;
	}
}
namespace Apart {
	export const C: C.Id = 2;
	export const read = C;
}
namespace Outer.Inner {
	export namespace C.Deep {
		export type Id = number;
	}
	export const C: C.Deep.Id = 2;
}
namespace Hidden {
	namespace C {
		export type Id = number;
	}
	const C: C.Id = 2;
	export const read = C;
}
print("Const", Const.C !== undefined, Const.before, Const.beside, Const.after);
print("Let", Let.C);
print("Pattern", Pattern.C !== undefined, Pattern.D !== undefined, Pattern.other);
print("Func", Func.C());
print("Two", Two.C !== undefined);
print("Behind", Behind.C);
print("Between", Between.C !== undefined);
print("Enumerated", Enumerated.C !== undefined);
print("Declared", Declared.C);
print("Apart", Apart.C !== undefined, Apart.read);
print("Outer", Outer.Inner.C !== undefined);
print("Hidden", Hidden.read);

export namespace Top {
	export type Id = number;
}
export const Top: Top.Id = 2;
export namespace TopLet {
	export type Id = number;
}
export let TopLet: TopLet.Id = 3;
export namespace TopPattern {
	export type Id = number;
}
export const [TopPattern] = [4 as TopPattern.Id];
export namespace TopFunc {
	export type Id = number;
}
export function TopFunc(): TopFunc.Id {
	return 5;
}
