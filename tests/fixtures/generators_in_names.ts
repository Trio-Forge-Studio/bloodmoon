// `yield` in the name of a method belongs to that method, which is no generator: it is `any`, without a word.
function* named() {
	class Named {
		[yield "first"]() {
			return 1;
		}
		static [yield "second"]() {
			return 2;
		}
	}
	const literal = {
		plain: 3,
		[yield "third"]() {
			return 4;
		},
	};
	return [Named, literal] as const;
}

const run = named();
print(run.next().value);
print((run as Generator<unknown, unknown, string>).next("one").value);
print((run as Generator<unknown, unknown, string>).next("two").value);
const made = (run as Generator<unknown, unknown, string>).next("three").value as [
	{ new (): { one(): number }; two(): number },
	{ plain: number; three(): number },
];
print(new made[0]().one(), made[0].two(), made[1].plain, made[1].three());

// With a return type too, whatever it is sent.
function* sent(): Generator<string, () => number, "size" | "count"> {
	const literal = {
		[yield "name"]() {
			return 5;
		},
	};
	class Sized {
		[yield "another"]() {
			return 6;
		}
	}
	return () => (literal as unknown as { size(): number }).size() + (new Sized() as unknown as { count(): number }).count();
}
const again = sent();
print(again.next().value);
print(again.next("size").value);
const last = again.next("count");
if (last.done === true) print(last.value());
