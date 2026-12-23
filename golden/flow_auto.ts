// Variables whose type follows what is assigned to them.
function plain(n: number) {
	let x;
	const before = x;
	x = n;
	const number = x;
	x = "text";
	const text = x;
	if (n > 1) x = true;
	return [before, number, text, x];
}

function lists(n: number) {
	const list = [];
	list.push(n);
	const one = list;
	list.push("a");
	const both = list;
	let other = [];
	for (let i = 0; i < n; i++) other.push(i);
	const numbers = other;
	other = ["b"];
	return [one, both, numbers, other];
}

function indexed(n: number) {
	const list = [];
	for (let i = 0; i < n; i++) list[i] = i * 2;
	return list;
}

function undefinedFirst(n: number) {
	let best = undefined;
	for (let i = 0; i < n; i++) {
		if (best === undefined || i > best) best = i;
	}
	return best;
}

function branches(flag: boolean) {
	let out;
	if (flag) out = 1;
	else out = "one";
	const f = (x: number | string) => x;
	return f(out);
}

print(plain(2), lists(2), indexed(3), undefinedFirst(3), branches(true));
