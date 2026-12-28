// A variable of a loop, which functions inside read and change: the loop has given it a value.
declare function run(f: () => void): void;
declare function take(value: number | string): void;
declare const xs: number[];
declare const pairs: Map<string, number>;
declare const rows: Array<{ size: number; name: string }>;
declare const grid: number[][];

for (let x of xs) run(() => take(x));
for (let x of xs) {
	run(() => {
		x++;
	});
}
for (let x of xs) {
	run(() => {
		return x++;
	});
}
for (let x of xs) {
	x += 1;
	const twice = () => {
		x *= 2;
		return x;
	};
	take(twice());
}
for (let [key, value] of pairs) {
	run(() => {
		key += "!";
		value -= 1;
		take(key);
		take(value);
	});
}
for (let { size, name } of rows) {
	run(() => {
		size += 1;
		take(name);
		take(size);
	});
}
for (let [a, b] of grid) {
	run(() => {
		a += b;
		take(a);
	});
}
for (let row of grid) {
	for (let x of row) {
		run(() => {
			x += row.size();
			take(x);
		});
		run(() => take(x));
	}
}
for (let x of xs) task.defer(() => print(x));
export function last() {
	for (let x of xs) {
		function read() {
			return x;
		}
		take(read());
	}
}
