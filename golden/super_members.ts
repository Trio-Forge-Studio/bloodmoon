interface Named {
	title: string;
}

class Named {
	constructor(public first: number, protected readonly second = 2) {}
	total() {
		return this.first + this.second;
	}
}

class Loud extends Named {
	own = super.total();
	third = () => super.second;
	read() {
		return [super.first, super.second, super.title];
	}
	write() {
		super.first = 3;
		super.first += 1;
	}
	total() {
		return super.total() * 2;
	}
}

const loud = new Loud(1);
print(loud.own, loud.total());
