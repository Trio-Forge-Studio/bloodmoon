// A field or a key whose value is `undefined` is not there in Luau.
const patch: { hp?: number } = { hp: undefined };
print("in:", "hp" in patch);
print("a spread over another:", { hp: 7, ...patch }.hp);
const rewards = new Map<string, number | undefined>();
rewards.set("win", undefined);
print("has:", rewards.has("win"));
print("size:", rewards.size());
print("get:", rewards.get("win"));
export {};
