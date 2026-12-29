// What `useState` asks of inference: a value, or a function that makes it.
declare function state<S>(init: S | (() => S)): [S, (next: S | ((prev: S) => S)) => void];
declare function state<S = undefined>(): [S | undefined, (next: S | ((prev: S | undefined) => S)) => void];

interface Todo {
	text: string;
	done?: boolean;
}

export function counters() {
	const [count, setCount] = state(0);
	const [made, setMade] = state(() => count + 1);
	setCount(made);
	setMade(prev => prev + count);
	return count + made;
}

export function lists() {
	const [items, setItems] = state<Todo[]>([]);
	const [names, setNames] = state(() => items.map(i => i.text));
	setItems([...items, { text: "a" }]);
	setItems(old => [...old, { text: `${names.size()}`, done: true }]);
	setNames(old => old.filter(n => n !== "a"));
	for (const n of names) print(n.upper());
	return items.size();
}

export function colors() {
	const [color, setColor] = state(() => new Color3());
	const [picked, setPicked] = state<Todo>();
	setColor(new Color3(1, 0, 0));
	setPicked(old => old ?? { text: `${color.R}` });
	return picked?.text ?? "none";
}
