// ---
type Bad = Lost | "x"; const a: Exclude<"a" | "b", Bad> = 5;
type Bad = Lost & { a: 1 }; type If<T> = [T] extends [string] ? 1 : 2; const a: If<Bad> = 3;
type Id<T> = T; type Bad = Id<Lost | 1> extends string ? 1 : 2; const a: Bad = 3;
type Names<T extends { Name: string }> = T | T["Name"]; type Bad = Names<Lost>; const a: Exclude<{ Name: "a" }, Bad> = 3;
const a: Lost extends string ? 1 : 2 = 3;
type Any<T> = T extends any ? 1 : 2; const a: Any<Lost> = 3;
const a: Exclude<"a" | "b", Enum.KeyCode.Lost | Enum.KeyCode.A> = 5;
