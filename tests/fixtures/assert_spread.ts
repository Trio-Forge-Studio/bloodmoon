// `assert` with a spread asks what JavaScript takes for true too, also behind a cast.
const holds = (f: () => void) => pcall(f)[0];
const none = [0] as const;
const why: [string, string] = ["", "is empty"];
print("plain:", holds(() => assert(...none)), holds(() => assert(...why)), holds(() => assert(...([1] as const))));
print("object:", holds(() => assert(...([{}] as [object, string?]))), holds(() => assert(...([undefined] as [object?]))));
print("behind a cast:", holds(() => (assert as (...values: [number]) => void)(...([1] as const))));
print("behind a cast:", holds(() => (assert as (...values: [number, string]) => void)(...([0, "no"] as [number, string]))));
export {};
