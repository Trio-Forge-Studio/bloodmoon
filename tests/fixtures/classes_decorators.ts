const seen: string[] = [];

function note(tag: string) {
	const made = `make ${tag}`;
	seen.push(made);
	return (target: object, key?: unknown, at?: unknown) => {
		const name = tostring(key);
		let place = "-";
		if (at === 0) place = "first";
		if (at === 1) place = "second";
		const line = `run ${tag} ${name} ${place}`;
		seen.push(line);
	};
}

function plain(target: object, key: string, more?: unknown) {
	const line = `plain ${key}`;
	seen.push(line);
}

let swapped = plain;

function seal<T>(target: T) {
	seen.push("seal");
	return target;
}

function mark(target: object) {
	seen.push("mark");
}

function whole(target: object, key: string, descriptor: object) {
	const line = `whole ${key}`;
	seen.push(line);
}

const tools = { note, plain };
const computed = "dynamic";

@seal
@mark
class Simple {
	@plain field = 1;
	@plain static count = 2;
	@plain method() {}
	@whole other() {}
}

@note("class 1")
@note("class 2")
class Ordered {
	@note("static field 1")
	@note("static field 2")
	static total = 1;

	@note("field 1")
	@note("field 2")
	value = 1;

	constructor(
		@note("ctor a 1") @note("ctor a 2") a: number,
		b: number,
		@note("ctor c") c?: number,
	) {
		this.value = a + b;
	}

	@note("static method")
	static make(@note("static param") a: number) {
		return new Ordered(a, a);
	}

	@note("method 1")
	@note("method 2")
	run(@note("param a") a: number, @note("param b 1") @note("param b 2") b: number) {
		return a + b;
	}
}

class Params {
	@plain run(@note("only") a: number) {
		return a;
	}
	quiet(@plain a: number, b: number) {
		return a + b;
	}
	static many(@swapped a: number, @swapped b: number) {
		return a + b;
	}
}

class Names {
	@plain [computed]() {}
	@plain ["odd name"]() {}
	@plain [computed + "x"]() {}
	@plain "quoted" = 1;
	@tools.plain member = 1;
	@swapped late() {}
	@swapped @swapped twice() {}
	@(true ? plain : swapped) chosen() {}
	bare!: number;
	@plain unset?: number;
}

abstract class Outline {
	@plain shared() {}
	abstract missing(): void;
}

function build() {
	@seal
	class Inner extends Outline {
		@plain override missing() {}
	}
	return new Inner();
}

@seal
export class Shared {
	@note("shared") name = "shared";
}

export const made = [new Simple().field, new Ordered(1, 2, 3).value, Ordered.make(4).value, new Params().run(5)];
build();
print(seen.join("\n"));
print(made.join(" "));
