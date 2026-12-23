// Identifiers of what packages declare.
interface Generic<T, M> {
    _flamework_macro_generic: [
        T,
        M
    ];
}
/** @metadata macro */
declare function id<T>(meta?: Generic<T, "id">): string;
id<string[]>("@rbxts/compiler-types:types/Array@Array" as never);
id<Map<string, number>>("@rbxts/compiler-types:types/Map@Map" as never);
id<Part>("@rbxts/types:include/generated/None@Part" as never);
id<Vector3>("@rbxts/types:include/roblox@Vector3" as never);
id<RBXScriptSignal>("@rbxts/types:include/roblox@RBXScriptSignal" as never);
id<Promise<void>>("@rbxts/compiler-types:types/Promise@Promise" as never);
