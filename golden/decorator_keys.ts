// What decorators are told of members with computed names, and classes that extend what they are given.

declare const mark: unique symbol;
const word = "worded";
const loose = "loose" as any;

const told = new Array<string>();
function byText(_target: object, key: string) {
	told.push(key);
}
function byMark(_target: object, key: symbol) {
	told.push(key === mark ? "mark" : "other");
}
function either<K extends string | symbol>(_target: object, key: K) {
	told.push(key === mark ? "mark" : (key as string));
}

class Marked {
	@byMark [mark]() {
		return 1;
	}
	@byText [word]() {
		return 2;
	}
	@byText ["in quotes"] = 3;
	@either plain() {
		return 4;
	}
	@byMark [loose]() {
		return 5;
	}
}

class Both {
	@either static [mark] = 1;
	@either static [word]() {
		return 2;
	}
}

type Maker = new (...args: any[]) => { size(by: number): number };
function doubled<T extends Maker>(base: T) {
	return class Doubled extends base {
		size(by: number | string) {
			return super.size(typeIs(by, "number") ? by : by.size()) * 2;
		}
	};
}

@doubled
class Plate {
	size(by: number) {
		return by + 1;
	}
}

const Wide = doubled(Plate);
const wide = new Wide();
print(told.join(" "));
print(new Marked()[mark](), new Marked()[word](), new Marked()["in quotes"], new Marked().plain());
print(Both[mark], Both[word]());
print(new Plate().size(2), wide.size(2));
