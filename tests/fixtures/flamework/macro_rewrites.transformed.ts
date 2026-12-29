// Macros that call another function of @flamework/core, found through `{@link}`.
import { Flamework as Flamework_1 } from "@flamework/core";
interface Generic<T, M> {
    _flamework_macro_generic: [
        T,
        M
    ];
}
interface Thing {
    size: number;
}
declare namespace Flamework {
    /** @metadata macro {@link _implements intrinsic-flamework-rewrite} */
    function implements<T>(value: object, id?: Generic<T, "id">): boolean;
    function _implements(value: unknown, id: unknown): boolean;
    /** @metadata macro intrinsic-arg-shift {@link _addPaths intrinsic-flamework-rewrite} */
    function addPaths<T extends string>(path: T, id?: Generic<T, "id">): void;
    function _addPaths(id: unknown): void;
}
/** @metadata macro {@link Flamework._implements intrinsic-flamework-rewrite} */
declare function outside<T>(value: object, id?: Generic<T, "id">): boolean;
/** @metadata macro {@link nowhere intrinsic-flamework-rewrite} */
declare function broken<T>(id?: Generic<T, "id">): boolean;
const thing: Thing = { size: 1 };
print(Flamework_1["_implements"]<Thing>(thing, "macro_rewrites@Thing" as never), Flamework_1["_implements"]<Thing>(thing, "macro_rewrites@Thing" as never), broken<Thing>("macro_rewrites@Thing" as never));
Flamework_1["_addPaths"]("$ps:a/b" as never);
