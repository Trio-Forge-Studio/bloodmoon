type Item = "wall" | "door" | "roof";

// A test leaves `current` with "None" alone, and a cast still sees a string.
export function pick(current: Item | "None", items: Item[]) {
	return current !== "None" ? [current] : items.filter((item) => (current as Item) === item);
}

export function level(at: 1 | 2 | 3) {
	if (at !== 1) return at;
	return (at as 2 | 3) + 1;
}

export function flag(on: true) {
	return (on as boolean) === false;
}
