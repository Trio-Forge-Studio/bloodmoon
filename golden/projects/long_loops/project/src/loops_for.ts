declare function num(): number;
declare function run(f: () => void): void;
declare const list: Array<number>;
declare const width: number;
const TOP = 10;
const STEP = 2;
const HALF = TOP / STEP;
const THIRD = TOP / 3;
const [FIRST, , LAST = 1] = [1, 2, 9];
let moving = 5;

// Bounds and steps roblox-ts can count on.
for (let i = 0; i < 10; i++) print(i);
for (let i = 0; i <= TOP; i += STEP) print(i);
for (let i = TOP; i > 0; i -= STEP) print(i);
for (let i = TOP; i >= HALF; i--) print(i);
for (let i = 0; TOP > i; i = i + 1) print(i);
for (let i = 0; 10 >= i; i = 2 + i) print(i);
for (let i = 9; 0 < i; i = i - (STEP + 1)) print(i);
for (let i = FIRST; i < LAST; i += -(-2)) print(i);
for (let i = -3; (i as number) < 2 ** 3; (i)++) print(i);
for (let i = 0x10; i < 1_00; i += 1e1) print(i);
for (let i = 0; i < TOP - 1; ++i) print(i);
for (let i = (TOP); i > -TOP; i -= -(-STEP)) print(i);
for (let i = 0; i < TOP + 1; i++) if (i > 3) break;

// And those it cannot.
for (let i = 0; i < THIRD; i++) print(i);
for (let i = 0; i < list.size(); i++) print(i);
for (let i = 0; i < moving; i++) print(i);
for (let i = 0; i < width; i++) print(i);
for (let i = 0; i < 1.5; i++) print(i);
for (let i = 0; i < 5; i += 0.5) print(i);
for (let i = 0; i < 5; i += 0) break;
for (let i = 0; i < 5; i--) break;
for (let i = 0; i < 5; i = 1 - i) break;
for (let i = 0; i < 5; i *= 2) break;
for (let i = 0; i !== 5; i++) print(i);
for (let i = 0; i < 5; ) i++;
for (let i = 0; i < 5; i++) i += 1;
for (let i = 0, j = 1; i < 5; i++) print(j);
function late() {
	for (let i = 0; i < LATER; i++) print(i);
	for (let i = 0; i < 9; i += LATER) print(i);
	const own = 3;
	for (let i = 0; i < own; i += own) print(i);
	{
		const inner = 1;
		for (let i = 0; i < inner; i += inner) print(i);
	}
}
const LATER = 3;
late();
let k = 0;
for (k = 1; k < 3; k++) print(k);
for (; k < 5; ) k++;
for (;;) break;
for (k++; k < 9; k += num());

// Variables that go into the next turn.
for (let i = 0; i < 3; i++) run(() => print(i));
for (let i = 0; i < 9; i++) {
	if (i === 1) continue;
	i += 1;
	if (i === 5) {
		run(() => print(i));
		continue;
	}
	switch (i) {
		case 99:
			continue;
	}
	for (const x of list) {
		if (x > i) continue;
	}
	while (num() > 3) continue;
}
for (let i = 0, n = () => i; i < 3; i++) print(n());
for (let i = 0; i < 9; i++) {
	try {
		if (i === 2) continue;
		if (num() > 2) break;
		i++;
	} catch {
		continue;
	}
}
for (let i = 0; i < 9; i++) {
	i++;
	try {
		for (let j = 0; j < 9; j++) {
			j++;
			try {
				if (j > i) continue;
			} finally {
				print(j);
			}
		}
		continue;
	} finally {
		print(i);
	}
}
for (let [a, b] = [0, 9]; a < b; a++, b--) {
	run(() => print(a, b));
	a += 1;
}
for (let i = 0; i < 3; i++) {
	i++;
	continue;
}
export {};
