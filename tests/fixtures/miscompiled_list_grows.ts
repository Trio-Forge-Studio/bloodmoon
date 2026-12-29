// A list that its callback makes longer: JavaScript asks once, before the first call, how far to go.
function calls(go: (list: Array<number>, grow: (n: number) => void) => unknown) {
	const list = [1, 2];
	let count = 0;
	go(list, () => {
		count++;
		if (count < 3) list.push(9);
	});
	return count;
}
print("forEach:", calls((list, grow) => list.forEach(grow)));
print("map:", calls((list, grow) => list.map(n => grow(n))));
print("filter:", calls((list, grow) => list.filter(n => (grow(n), true))));
print("mapFiltered:", calls((list, grow) => list.mapFiltered(n => (grow(n), n))));
print("some:", calls((list, grow) => list.some(n => (grow(n), false))));
print("every:", calls((list, grow) => list.every(n => (grow(n), true))));
print("find:", calls((list, grow) => list.find(n => (grow(n), n > 9))));
print("findIndex:", calls((list, grow) => list.findIndex(n => (grow(n), n > 9))));
print("reduce:", calls((list, grow) => list.reduce((sum, n) => (grow(n), sum + n), 0)));
// `for … of` goes on to what is new, in both.
print(
	"for of:",
	calls((list, grow) => {
		for (const n of list) grow(n);
	}),
);
export {};
