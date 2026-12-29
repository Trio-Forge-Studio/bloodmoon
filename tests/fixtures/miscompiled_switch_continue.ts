// `continue` in a `switch` goes on with the loop around it. In Luau it only leaves the `switch`, and
// what stands after the `switch` runs. One line for each shape.
let said = new Array<string>();
const tell = (shape: string) => {
	print(`${shape}: ${said.join(" ")}`);
	said = [];
};

for (const n of [0, 1]) {
	switch (n) {
		case 0:
			continue;
		case 1:
			said.push("one");
	}
	said.push(`after ${n}`);
}
tell("for of");

for (let i = 0; i < 4; i++) {
	switch (i) {
		case 1:
			i++;
			continue;
	}
	said.push(`after ${i}`);
}
tell("for");

let left = 3;
while (left > 0) {
	left--;
	switch (left) {
		case 1:
			continue;
	}
	said.push(`after ${left}`);
}
tell("while");

do {
	left++;
	switch (left) {
		case 1:
			continue;
		default:
			said.push("other");
	}
	said.push(`after ${left}`);
} while (left < 3);
tell("do");

for (const n of [0, 1, 2]) {
	switch (n) {
		case 0:
			said.push("zero");
		default:
			switch (n + 1) {
				case 1:
					continue;
				case 2:
					break;
				default:
					said.push("inner");
			}
			said.push(`between ${n}`);
	}
	said.push(`after ${n}`);
}
tell("switch in a switch");

for (const n of [0, 1, 2]) {
	switch (n) {
		case 0:
			try {
				continue;
			} finally {
				said.push("finally");
			}
		case 1:
			try {
				if (n === 1) error("thrown", 0);
			} catch {
				continue;
			}
	}
	said.push(`after ${n}`);
}
tell("behind try");

for (const n of [0, 1, 2]) {
	switch (n) {
		case 0:
			for (const m of [0, 1]) {
				if (m === 0) continue;
				said.push(`inner ${m}`);
			}
			break;
		case 1:
			if (left > 0) continue;
	}
	said.push(`after ${n}`);
}
tell("in an if, beside a loop of its own");

for (const n of [0, 1]) {
	for (const m of [0, 1]) {
		switch (m) {
			case 0:
				continue;
		}
		said.push(`${n}${m}`);
	}
}
tell("two loops");

// Where nothing stands after the `switch`, and in an `if`, it is right.
for (const n of [0, 1, 2]) {
	switch (n) {
		case 1:
			continue;
		default:
			said.push(`${n}`);
	}
}
tell("nothing after");
for (const n of [0, 1, 2]) {
	if (n === 1) continue;
	said.push(`${n}`);
}
tell("no switch");
export {};
