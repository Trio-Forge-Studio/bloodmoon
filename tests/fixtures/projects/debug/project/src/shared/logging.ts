import { $assert, $error, $print, $warn } from "rbxts-transform-debug";

// Before the first.
$print("hello", 1, [2]);
$print();
$warn("careful", ...["a", "b"]);

export function check(x?: number, why = "none") {
	// A comment of the statement.
	$assert(x !== undefined, "no x");
	$assert(x > 1);
	$assert(why, `because ${why}`);
	$assert((x + 1) * 2 === 4, why === "none" ? "a" : "b");
	$assert("it's \"quoted\" \\ `${why}`" !== why);
	if (x === 3) $error("three");
	if (x === 4) $error("four", 2);
	if (x === 5) $error(why + "!" + "?", 2);
	if (x === 6) $error(why === "none" ? "a" : "b");
	if (x === 7) $error(`t${x}`);
	if (x === 8) $error((why as string));
	if (x === 9) $error(why ?? "d");
	if (x === 10) $error("a" + "b");
	return x;
}

export const later = () => $print("later", check(3));

class Shop {
	items = new Array<string>();
	add(item: string) {
		$print(
			"adding",
			item,
		);
		this.items.push(item);
		$print("nested", this.items.map(i => { $warn(i); return i; }));
	}
}
new Shop().add("it's");
