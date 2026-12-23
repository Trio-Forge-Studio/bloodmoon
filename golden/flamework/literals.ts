// Text and numbers that need care to write again.
interface Generic<T, M> {
	_flamework_macro_generic: [T, M];
}
interface Caller<M> {
	_flamework_macro_caller: M;
}

/** @metadata macro */
declare function guard<T>(meta?: Generic<T, "guard">): unknown;
/** @metadata macro */
declare function id<T>(meta?: Generic<T, "id">): string;
/** @metadata macro */
declare function source(value: unknown, code?: Caller<"text">, column?: Caller<"character">): void;

interface Odd {
	'single "quoted"': 'it\'s "here"';
	"back\\slash": "a\nb";
	12: 0.5;
}

guard<Odd>();
guard<"" | 0 | 1.25>();
id<'say "hi"'>();
guard<"é☃😀" | "\u00e9t">();
source("é");
source("a\n\"b\"");
source('single');	source("after a tab");
