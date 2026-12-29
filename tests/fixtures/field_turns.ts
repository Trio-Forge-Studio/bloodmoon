declare function after(f: () => void): void;
// The field of a class keeps the variable of the turn in which the class is made.
export function kept() {
	const made: { n: number }[] = [];
	for (let i = 0; i !== 3; i++) {
		class Box {
			n = i;
			later = () => i;
		}
		const later = class {
			n = i * 10;
		};
		made.push(new Box(), new later());
		after(() => print(new Box().n, new later().n));
	}
	return made.map(m => m.n);
}
export function outlives() {
	let Last = class {
		n = -1;
	};
	for (let i = 0; i !== 2; i++) {
		Last = class {
			n = i;
		};
	}
	return new Last().n;
}
// These are read at once.
export function at_once() {
	let sum = 0;
	for (let i = 0; i !== 3; i++) {
		class Box {
			static n = i;
			static {
				sum += i;
			}
		}
		sum += Box.n;
	}
	return sum;
}
