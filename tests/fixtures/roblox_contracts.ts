// Networking: contracts, middleware over tuples, and pages of results.
type Contract = Record<string, (...args: never[]) => unknown>;
type Client<C extends Contract> = { readonly [K in keyof C]: { fire(...args: Parameters<C[K]>): void; call(...args: Parameters<C[K]>): Promise<ReturnType<C[K]>> } };
type Server<C extends Contract> = { [K in keyof C]?: (player: Player, ...args: Parameters<C[K]>) => ReturnType<C[K]> };
interface Shop extends Contract { buy: (id: string, count: number) => boolean; stock: () => ReadonlyMap<string, number>; tip: (n: number) => void }
declare const remote: RemoteFunction<(name: string, args: unknown[]) => unknown>;
declare const event: RemoteEvent<(name: string, args: unknown[]) => void>;
export function client<C extends Contract>(names: ReadonlyArray<keyof C & string>): Client<C> {
	const out: Partial<Record<keyof C, unknown>> = {};
	for (const name of names) {
		out[name] = {
			fire: (...args: unknown[]) => event.FireServer(name, args),
			call: (...args: unknown[]) => new Promise((done, fail) => { const [ok, v] = pcall(() => remote.InvokeServer(name, args)); if (ok) done(v); else fail(v); }),
		};
	}
	return out as Client<C>;
}
export function serve<C extends Contract>(handlers: Server<C>, limit = 10) {
	const used = new Map<Player, number>();
	remote.OnServerInvoke = (player, name, args) => {
		if (!typeIs(name, "string") || !typeIs(args, "table")) return undefined;
		const n = (used.get(player) ?? 0) + 1;
		used.set(player, n);
		if (n > limit) error(`${player.Name} asks too much`, 0);
		const f = handlers[name as keyof C] as ((p: Player, ...a: unknown[]) => unknown) | undefined;
		return f?.(player, ...(args as unknown[]));
	};
	task.spawn(() => { while (task.wait(1)) used.clear(); });
}
const shop = client<Shop>(["buy", "stock", "tip"]);
shop.buy.call("hat", 2).then((ok) => print(ok ? "yes" : "no")).catch((e) => warn(e));
shop.tip.fire(5);
export const total = async () => { const s = await shop.stock.call(); let n = 0; for (const [, c] of s) n += c; return n; };
serve<Shop>({ buy: (p, id, n) => p.UserId > 0 && id !== "" && n > 0, stock: () => new Map([["hat", 1]]) });
const curry = <A extends unknown[], B extends unknown[], R>(f: (...x: [...A, ...B]) => R, ...a: A) => (...b: B) => f(...([...a, ...b] as [...A, ...B]));
print(curry((x: number, y: string, z: boolean) => `${x}${y}${z}`, 1, "a")(true));
function* pages<T extends defined>(p: Pages<T>) { while (true) { for (const v of p.GetCurrentPage()) yield v; if (p.IsFinished) return; p.AdvanceToNextPageAsync(); } }
for (const f of pages({} as FriendPages)) print(f.Username, f.Id, f.IsOnline);
