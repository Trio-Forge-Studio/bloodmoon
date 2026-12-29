// A method that is written out, asked for by a name that is worked out, or of one of several types.
function lower(): "lower" {
	print("asked for lower");
	return "lower";
}
function either(up: boolean): "upper" | "lower" {
	print("asked for either");
	return up ? "upper" : "lower";
}
function push(): "push" {
	print("asked for push");
	return "push";
}
const text = "Ab";
print("one name:", text[lower()]());
print("two names:", text[either(true)](), text[either(false)]());
print("in brackets:", text["upper"]());

const list = [1];
print("pushed:", list[push()](2), list.join(" "));
let made = 0;
const fresh = () => {
	print("made");
	made++;
	return [made];
};
print("in order:", fresh()[push()](made));

// Each of them has it, and Luau has one way to write it.
const count = (x: number[] | ReadonlyArray<string>) => x.size();
print("lists:", count([1, 2]), count(["a"]));
const some = (x?: number[] | string[]) => x?.size();
print("maybe:", some(), some(["a"]));
const same = "size";
print("a constant:", list[same]());

// No macro at all.
type Own = { size: () => number; push: () => string };
const own = (x: Own | { size: () => number }) => x.size();
print("own:", own({ size: () => 7 }), own({ size: () => 8, push: () => "" }));
const mine: Own = { size: () => 9, push: () => "mine" };
print("own, by name:", mine[push()]());
export {};
