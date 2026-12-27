// A function takes the `this` it is expected to have, and who uses the declarations has to call it so.
function make<F extends (this: defined, by: string) => void>(f: F): { click: F } {
	return { click: f };
}
export const button = make(function (by: string) {
	print("clicked by", by);
});
function plain<F extends (this: void, by: string) => void>(f: F) {
	return { click: f };
}
export const free = plain(function (by: string) {
	print("called by", by);
});
export const own = make(function (this: { a: 1 }, by) {
	print("own", by);
});
export const arrow = make((by: string) => print(by));
