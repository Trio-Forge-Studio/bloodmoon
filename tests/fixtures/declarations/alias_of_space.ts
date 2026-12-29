// `import a = b.c` keeps the namespace that it names, also one that holds only types.
namespace Types {
	export type Id = number;
	export namespace Deep {
		export interface Row { id: Id }
	}
}
namespace Unused { export type Id = string }
import Id = Types.Id;
export const id: Id = 1;

namespace Rows { export namespace In { export interface Row { a: 1 } } }
import In = Rows.In;
import Row = In.Row;
export declare const row: Row;

// Another thing of the same name is none.
namespace Both { export type Id = string }
export namespace Outer {
	interface Both { b: 1 }
	import Id = Both.Id;
	export const id: Id = "a";
	namespace Hidden { export type Id = boolean }
	namespace Left { export type Id = boolean }
	import Own = Hidden.Id;
	export const own: Own = true;
	export namespace Shown { export type Id = 1 }
	import Seen = Shown.Id;
	export const seen: Seen = 1;
}

enum Color { Red, Blue }
import Red = Color.Red;
export declare const red: Red;

namespace Whole { export type A = 1 }
import W = Whole;
export declare const whole: W.A;

namespace Given { export type A = 2 }
export import G = Given.A;

namespace Never { export type A = 3 }
import N = Never.A;
declare const never: N;
