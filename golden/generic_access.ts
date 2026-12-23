// What a generic type's members are bound by decides which operators and macros they get.
interface Stats { health: number; name: string; list: number[]; either: number | string; maybe?: number; flag: boolean }
type Kept<T> = T extends string ? string : number;
type Only<T extends string> = T extends "a" ? "x" : "y";

export class Watched<A extends Stats> {
	constructor(private stats: A) {}
	on<K extends keyof A>(key: K, run: (now: A[K], old?: A[K]) => void) {
		run(this.stats[key]);
	}
	start() {
		this.on("health", (now, old) => {
			if (now <= 0 && old! > 0) print(now + 1, `${now}`);
			if (now) print("not zero");
			print(old ?? 1, old ? 1 : 2);
		});
		this.on("name", now => {
			if (now < "a") print(now.size(), now + "x", now ? 1 : 2);
		});
		this.on("list", now => {
			print(now[0], now.size(), now ? 1 : 2);
			for (const x of now) print(x);
		});
		this.on("either", now => print(now ? 1 : 2, `${now}`));
		this.on("maybe", now => print(now ? 1 : 2));
		this.on("flag", now => print(now ? 1 : 2, !now));
	}
}

export function both<T extends { size: number; tags: string[] }>(it: T, key: "size", kept: Kept<T>, only: Only<"a" | "b">) {
	const n = it[key];
	const m: T["size"] = n;
	print(n + m, n ? 1 : 2, n > m, kept ? 1 : 2, only ? 1 : 2, only + "z");
	return it.tags.map(tag => tag + "!");
}
