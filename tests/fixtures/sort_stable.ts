// `sort` with a function keeps the order of entries of which neither comes before the other, as in JavaScript.
interface Entry {
	hp: number;
	at: number;
}
const entries = (...all: number[]) => all.map((hp, at): Entry => ({ hp, at }));
const shown = (list: Entry[]) => list.map((e) => `${e.hp}${string.char(97 + (e.at % 26))}`).join(" ");
const byHp = (a: Entry, b: Entry) => a.hp < b.hp;

const none: Entry[] = [];
print("none:", none.sort(byHp) === none, none.size());
const one = entries(1);
let asked = 0;
one.sort((a, b) => {
	asked++;
	return a.hp < b.hp;
});
print("one:", shown(one), asked);
print("two:", shown(entries(2, 1).sort(byHp)), shown(entries(1, 2).sort(byHp)), shown(entries(1, 1).sort(byHp)));
print("three:", shown(entries(2, 1, 2).sort(byHp)), shown(entries(1, 1, 0).sort(byHp)));
print("eight:", shown(entries(2, 1, 2, 1, 2, 1, 2, 1).sort(byHp)));
print("nine:", shown(entries(1, 1, 1, 1, 1, 1, 1, 1, 0).sort(byHp)));
print("equal:", shown(entries(1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1).sort(byHp)));
const many: number[] = [];
for (let i = 0; i < 40; i++) many.push((i * 7) % 5);
print("many:", shown(entries(...many).sort(byHp)));
print("downwards:", shown(entries(...many).sort((a, b) => a.hp > b.hp)));
print("in order:", shown(entries(0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10).sort(byHp)), shown(entries(9, 8, 7, 6, 5, 4, 3, 2, 1, 0).sort(byHp)));

// By one thing, then by another: the second sorting keeps what the first did.
const twice = entries(3, 1, 2, 3, 1, 2, 3, 1, 2, 3, 1, 2);
print("twice:", shown(twice.sort((a, b) => a.at > b.at).sort(byHp)));

// An error leaves the list as it was.
const kept = entries(5, 4, 3, 2, 1, 5, 4, 3, 2, 1, 0);
const [ok, why] = pcall(() =>
	kept.sort((a, b) => {
		if (a.hp === 0 || b.hp === 0) throw "no zero";
		return a.hp < b.hp;
	}),
);
print("error:", ok, `${why}`.find("no zero")[0] !== undefined, shown(kept));

// A function that contradicts itself loses nothing.
for (const size of [2, 3, 8, 9, 20]) {
	const list: number[] = [];
	for (let i = 0; i < size; i++) list.push(i);
	list.sort(() => true);
	list.sort((a, b) => (a + b) % 3 === 0);
	print("contradicts itself:", list.size(), list.sort((a, b) => a < b).join(" "));
}

// A list that holds nothing at a place, which TypeScript only takes behind a cast. The function says that it comes last, as it does in JavaScript.
const gap = [3, undefined, 1, 2] as unknown as number[];
gap.sort((a, b) => a !== undefined && (b === undefined || a < b));
print("a gap:", gap[0], gap[1], gap[2], gap[3]);

// What the function does to the entries while they are sorted is written over, and what it adds stays.
const changed = entries(3, 2, 1);
let first = true;
changed.sort((a, b) => {
	if (first) {
		first = false;
		changed[0] = { hp: 9, at: 25 };
		changed.push({ hp: 0, at: 24 });
	}
	return a.hp < b.hp;
});
print("changed:", shown(changed));

// The function may be missing, and the list is asked for once.
const maybe = (list: number[], by?: (a: number, b: number) => boolean) => list.sort(by).join(" ");
print("without:", maybe([3, 1, 2]), maybe([3, 1, 2], (a, b) => a > b), [3, 1, 2].sort().join(" "), [3, 1, 2].sort(undefined).join(" "));
let made = 0;
const make = () => {
	made++;
	return entries(2, 1);
};
print("made once:", shown(make().sort(byHp)), made);
make().sort(byHp);
print("made again:", made);

// Luau's own does not let its function wait.
const waited = entries(3, 1, 2);
waited.sort((a, b) => {
	task.wait();
	return a.hp < b.hp;
});
print("waits:", shown(waited));
export {};
