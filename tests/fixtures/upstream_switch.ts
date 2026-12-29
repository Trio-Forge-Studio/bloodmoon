// Cases reported against roblox-ts since September 2026, in our own words. What stock does is
// expected here even where it is wrong.
declare function num(): number;
declare function run(f: () => void): void;

// 3144: clauses after `default`.
export function after(kind: string) {
	switch (kind) {
		case "x":
			return 1;
		default:
			return 2;
		case "y":
			return 3;
	}
}
export function between(n: number) {
	let seen = "";
	switch (n) {
		case 1:
			seen += "1";
		default:
			seen += "d";
		case num():
			seen += "n";
			break;
		case 3:
			seen += "3";
	}
	return seen;
}
export function first(n: number) {
	switch (n) {
		default:
			print("d");
		case 1:
			print("one");
	}
}

// 3145: a closure that reads what a later clause declares.
export function closure(n: number) {
	let get: (() => string) | undefined;
	switch (n) {
		case 1:
			get = () => later + 1;
		case 2:
			const later = "l";
			return get ? get() : later;
		case 3:
			run(() => print(other));
		case 4:
			let other = 1;
			other++;
	}
	return "";
}

// 3146: functions, classes and enums a clause declares.
export function declares(n: number) {
	switch (n) {
		case 1:
			function make() {
				return "made";
			}
			class Held {
				value = 1;
			}
			enum Kind {
				A,
				B,
			}
		case 2:
			print(make(), new Held().value, Kind.B);
			return make();
		case 3:
			async function wait() {
				return 1;
			}
			function* count() {
				yield 1;
			}
		case 4:
			print(wait, count);
	}
	return "";
}
export function before(n: number) {
	switch (n) {
		case 1:
			return hoisted();
		case 2:
			function hoisted() {
				return 1;
			}
	}
	return 0;
}

// 3147: a clause that declares the name of what is switched over.
export function shadow(value: string, count: number) {
	const key = value;
	switch (key) {
		case "a":
			let key: string | undefined = "inner";
		case "b":
			return key;
	}
	switch (count) {
		case 1:
			const count = 5;
			print(count);
			break;
		case 2:
			print(count!);
	}
	return "";
}

// 3149, 3153: a name read by a closure of its own clause before it is declared.
export function forward(n: number) {
	let it = 1;
	switch (n) {
		case 0:
			const read = () => it;
			let it = 10;
			print(read());
		case 2:
			it = 20;
	}
	return it;
}
export function forwardAlone(n: number) {
	switch (n) {
		case 0:
			const read = () => it;
			let it = 10;
			it += 1;
			return read();
		default:
			const again = () => that;
			const that = 1;
			return again();
	}
}

// 2899, 3125: `continue` in a `switch` in a loop.
export function goes_on(list: Array<number>) {
	for (const n of list) {
		switch (n) {
			case 0:
				continue;
			case 1:
				if (num() > 1) continue;
				break;
			default:
				switch (num()) {
					case 5:
						continue;
				}
				print(n);
		}
		print("after");
	}
	for (let i = 0; i < 3; i++) {
		switch (i) {
			case 1:
				i++;
				continue;
		}
		print(i);
	}
	let left = 3;
	while (left > 0) {
		left--;
		switch (left) {
			case 1:
				continue;
		}
		print(left);
	}
	do {
		left++;
		switch (left) {
			case 1:
				continue;
		}
	} while (left < 3);
	for (const n of list) {
		try {
			switch (n) {
				case 1:
					continue;
				case 2:
					break;
			}
			print(n);
		} catch {}
	}
}

// 2900: what is switched over is worked out once.
export function once() {
	let held = 1;
	function raise() {
		held++;
		return 0;
	}
	switch (held) {
		case raise():
			break;
		case 2:
			print("twice");
	}
}

// 2052 and 2920: a default that is fallen into, and enums as clauses.
enum Mood { Calm, Loud = 5 }
export function moods(mood: Mood) {
	let y = 1;
	switch (mood) {
		case Mood.Calm:
			let y = 2;
		default:
			y = 3;
	}
	switch (mood) {
		case Mood.Loud:
			print("loud");
	}
	return y;
}
