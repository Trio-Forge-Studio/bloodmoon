declare function get(n: number): Promise<number>;

class Loader {
	private seen = 0;
	readonly later = async (n: number) => (await get(n)) + this.seen;

	async load(n: number) {
		this.seen += await get(n);
		return this.seen;
	}
	async "with spaces"() {}
	async typed(n = 1, ...rest: number[]): Promise<string> {
		return `${await this.load(n)}${rest.size()}`;
	}
	static async make(n: number) {
		const made = new Loader();
		await made.load(n);
		return made;
	}
	plain(): Promise<number> {
		return this.load(1);
	}
}

class Cached extends Loader {
	async load(n: number) {
		const got = await super.load(n);
		return got * 2;
	}
}

export async function run() {
	const loader = await Loader.make(2);
	print(await loader.load(1), await loader.typed(), await loader.later(3));
	await loader["with spaces"]();
	print(await new Cached().load(4), (await Loader.make(1)).plain());
}
