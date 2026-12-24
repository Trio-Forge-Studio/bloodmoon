// A data store with sessions, retries and budgets.
const DataStoreService = game.GetService("DataStoreService");
const Players = game.GetService("Players");
const RunService = game.GetService("RunService");
interface Save { coins: number; items: Array<{ id: string; level: number }>; last?: number }
const EMPTY: Readonly<Save> = { coins: 0, items: [] };
type Result<T> = { ok: true; value: T } | { ok: false; why: string };
function attempt<T>(times: number, body: () => T): Result<T> {
	let why = "never ran";
	for (let i = 0; i < times; i++) {
		const [ok, value] = pcall(body);
		if (ok) return { ok, value: value as T };
		why = tostring(value);
		task.wait(2 ** i);
	}
	return { ok: false, why };
}
class Session {
	static readonly open = new Map<Player, Session>();
	private dirty = false;
	private constructor(readonly player: Player, private save: Save, private readonly keys: DataStoreKeyInfo | undefined) {}
	static load(player: Player) {
		const store = DataStoreService.GetDataStore("saves", player.UserId > 0 ? "live" : "test");
		const read = attempt(3, () => [...store.GetAsync<Save>(`player_${player.UserId}`)] as [Save | undefined, DataStoreKeyInfo]);
		if (!read.ok) { player.Kick(read.why); return undefined; }
		const [held, info] = read.value;
		const session = new Session(player, held ?? { ...EMPTY, items: [...EMPTY.items] }, info);
		Session.open.set(player, session);
		return session;
	}
	give(n: number) { this.save.coins = math.max(0, this.save.coins + n); this.dirty = true; return this; }
	age() { return this.keys ? os.time() - this.keys.CreatedTime / 1000 : 0; }
	store() {
		if (!this.dirty && RunService.IsStudio()) return true;
		const data = DataStoreService.GetDataStore("saves");
		const wrote = attempt(3, () => data.UpdateAsync<Save, Save>(`player_${this.player.UserId}`, (old) => {
			const merged = { ...(old ?? EMPTY), ...this.save, last: DateTime.now().UnixTimestamp } as Save;
			return $tuple(merged);
		})[0]);
		return wrote.ok;
	}
}
Players.PlayerAdded.Connect((p) => { const s = Session.load(p); if (s) s.give(10).age(); });
Players.PlayerRemoving.Connect((p) => { Session.open.get(p)?.store(); Session.open.delete(p); });
game.BindToClose(() => { for (const [, s] of Session.open) task.spawn(() => s.store()); });
const ordered = DataStoreService.GetOrderedDataStore("top");
const pages = ordered.GetSortedAsync(false, 10);
while (true) {
	for (const { key, value } of pages.GetCurrentPage()) print(key, (value as number) + 1);
	if (pages.IsFinished) break;
	pages.AdvanceToNextPageAsync();
}
print(DataStoreService.GetRequestBudgetForRequestType(Enum.DataStoreRequestType.GetAsync));
