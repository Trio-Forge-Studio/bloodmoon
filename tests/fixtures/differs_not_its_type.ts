// A value that is something else than its type says. JavaScript asks the value itself; Luau is written for what the type says.
const word = (value: unknown) => value as string;
const none = word(0);
print(none ? "yes" : "no");
print(!none);
print(none || "other");
print(none + 1);
const told: any = 0;
const text: string = told;
print(text ? "yes" : "no");
// Asked again, and kept.
const again: unknown = none;
print(typeIs(again, "string") && again ? "yes" : "no");
export {};
