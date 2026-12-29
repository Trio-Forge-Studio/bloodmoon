// Paths Flamework cannot place.
interface Path<T> {
	_flamework_intrinsic: ["path", T];
}
/** @metadata macro */
declare function add<T extends string>(path: T, meta?: Path<T>): void;
declare const some: string;

add("other/file.ts");
add("../src");
add("src");
add(some);
add<"src" | "other">("src");
