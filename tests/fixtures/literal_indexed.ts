// What Luau reads after a name only: a member or an index of something that is written as `nil`, `1`, `true` or a text.
type Named = { a: number };
const goes = (f: () => unknown) => pcall(f)[0];
print("nil", goes(() => (undefined as unknown as Named).a), goes(() => undefined!));
print("index", goes(() => (undefined as unknown as Array<number>)[0]));
print("called", goes(() => (undefined as unknown as () => void)()));
print("method", goes(() => (undefined as unknown as { m(): void }).m()));
print("optional", (undefined as Named | undefined)?.a);
print("class", goes(() => classIs(undefined as never, "Folder")));
export {};
