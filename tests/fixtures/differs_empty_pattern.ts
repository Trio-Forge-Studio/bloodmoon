// A pattern without names reads nothing, so in Luau nothing stops it, whatever stands behind it.
interface Box {
	inner?: { n: number };
}
const box: Box = {};
print(
	"a declaration:",
	pcall(() => {
		const {} = box.inner!;
	})[0],
);
const taken = ({}: { n: number }) => 1;
print("a parameter:", pcall(() => taken(box.inner!))[0]);
const {} = { n: 1 };
print("something there:", taken({ n: 1 }));
export {};
