// The value of a function that is read above its line, and not called there. It is nothing with roblox-ts, and nothing says so.
const kept: unknown = below;
const list: Array<unknown> = [below];
const box: { f?: unknown } = { f: below };
function below() {
	return 1;
}
print("a variable:", kept !== undefined);
print("a list:", list.size());
print("an object:", box.f !== undefined);
print("a condition:", (reached as unknown) !== undefined ? "there" : "not there");
print(reached);
function reached() {
	return 1;
}
// Below its line, and in a function that runs below it, it is there.
const later = () => last;
function last() {
	return 1;
}
print("read later:", later() === last);
export {};
