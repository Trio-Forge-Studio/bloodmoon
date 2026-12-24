import { $env, $NODE_ENV } from "rbxts-transform-env";

// Lost with the if.
if ($NODE_ENV === "production") {
	// Stays.
	print("production");
	// At the end.
} else {
	print($env.string("TOKEN") ?? "named all the same");
}

/* Lost too. */ // And this.
if ($env.boolean("MISSING")) print("no"); // After it.
// Before the next.
print(1);

if ($env.boolean("MISSING")) {
	print("no");
} else if ($env.boolean("FLAG")) {
	print("flag");
} else print("neither");

if (math.random() > 0.5) {
	print("some");
	// In between.
} else if ($NODE_ENV === "test") {
	print("test");
} else if (math.random() > 0.2) {
	print("others");
}

// Not only for the macros.
if (true) {
	const a = 1;
	print(a);
}
if (false) print(1);
else print(2);
if ((true)) print(3);
if (!false) print(4);

if ($env.string("TOKEN")) print("a string is no boolean");
if ($env.number("PORT", 1) !== 0) { print("a number"); } else if ($env.string("SPACED")) print(5);

function main(x: number) {
	print("first") // no semicolon
	if ($env.boolean("FLAG")) (print)("called")
	else print("not")
	// Kept, as it is the next one's.
	print(x)
	if ($NODE_ENV === "test") {
		return;
	}
	for (const i of $range(1, 2)) if ($env.boolean("FLAG")) print(i); else print(-i);
	if (x > 1) if ($env.boolean("MISSING")) print("a"); else print("b"); else print("c");
	do if (true) x--; while (x > 0);
	while (x > 1) if (false) x--;
	{ /* one */ if (true) /* two */ print(1); /* three */ }
	switch (x) { case 1: if (true) { print(1); break; } default: if (false) return; }
	const f = () => { if (true) { return 1; } else { return 2; } };
	return f() // the end
}
main(1);
if (true) print("last"); else print("never");
// Lost at the end.
