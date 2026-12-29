// `t` is taken, so the import gets another name.
import { t as t_1 } from "@rbxts/t";
interface Generic<T, M> {
    _flamework_macro_generic: [
        T,
        M
    ];
}
/** @metadata macro */
declare function guard<T>(meta?: Generic<T, "guard">): unknown;
/** @metadata macro */
declare function id<T>(meta?: Generic<T, "id">): string;
/** @metadata macro */
declare function odd<T>(meta?: Generic<T, "nothing">): unknown;
const t = 1;
guard<string>(t_1["string"] as never);
print(t);
