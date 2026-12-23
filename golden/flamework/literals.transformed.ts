// Text and numbers that need care to write again.
import { t as t } from "@rbxts/t";
interface Generic<T, M> {
    _flamework_macro_generic: [
        T,
        M
    ];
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
guard<Odd>(t["interface"]({
    "single \"quoted\"": t["literal"]("it's \"here\""),
    "back\\slash": t["literal"]("a\nb"),
    "12": t["literal"](0.5)
}) as never);
guard<"" | 0 | 1.25>(t["literalList"]([
    "",
    0,
    1.25
]) as never);
id<'say "hi"'>("$ps:say \"hi\"" as never);
guard<"é☃😀" | "\u00e9t">(t["literal"]("\u00E9\u2603\uD83D\uDE00", "\u00E9t") as never);
source("é", "source(\"\u00E9\")" as never, 1 as never);
source("a\n\"b\"", "source(\"a\\n\\\"b\\\"\")" as never, 1 as never);
source('single', "source('single')" as never, 1 as never);
source("after a tab", "source(\"after a tab\")" as never, 19 as never);
