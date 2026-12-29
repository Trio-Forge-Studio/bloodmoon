// What roblox-ts gets wrong: a function that is assigned and reads this. `bloodmoon/no-miscompiled` warns of each line that `run/miscompiled_this.json` lets differ.
/** Prints what `f` gives, or that it threw. */
function show(name: string, f: () => unknown) {
	const [ok, value] = pcall(f);
	print(name, ok ? value : "threw");
}
interface Run {
	value: number;
	run(): number;
	add(by: number): number;
	field?: () => number;
}
const plain: Run = {
	value: 1,
	run() {
		return 0;
	},
	add(by) {
		return by;
	},
};

show("assigned", () => {
	plain.run = function () {
		return this.value;
	};
	return plain.run();
});
show("assigned by a key", () => {
	plain["run"] = function () {
		return this.value;
	};
	return plain.run();
});
show("assigned to a field", () => {
	plain.field = function () {
		return this.value;
	};
	return plain.field();
});
show("arrow in it", () => {
	plain.run = function () {
		return [1].map(by => this.value + by)[0];
	};
	return plain.run();
});
show("in another class", () => {
	class Other {
		value = 9;
		take() {
			plain.run = function () {
				return this.value;
			};
			return plain.run();
		}
	}
	return new Other().take();
});
show("with this among its parameters", () => {
	plain.run = function (this: Run) {
		return this.value;
	};
	return plain.run();
});
show("with this and another", () => {
	plain.add = function (this: Run, by: number) {
		return this.value + by;
	};
	return plain.add(1);
});
show("without this", () => {
	plain.run = function () {
		return 5;
	};
	return plain.run();
});
show("method", () => {
	const made = {
		value: 6,
		run() {
			return this.value;
		},
	};
	return made.run();
});
show("function in an object", () => {
	const made = {
		value: 7,
		run: function () {
			return this.value;
		},
	};
	return made.run();
});
export {};
