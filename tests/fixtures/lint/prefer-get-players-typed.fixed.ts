// rules: roblox-ts/prefer-get-players
/* eslint roblox-ts/prefer-get-players: ["error", { "validateType": true }] */
declare const players: Players;
declare const maybe: Players | undefined;
declare const either: Players | Workspace;
declare const crossed: Players & { readonly _brand: "a" };
declare const folder: Folder;
declare const anything: any;
declare const less: Omit<Players, "GetPlayers">;
interface More extends Players {
	extra: number;
}
interface Mine {
	GetChildren(): Array<Instance>;
	GetPlayers(): Array<Player>;
}
declare const more: More;
declare const mine: Mine;
declare const GetChildren: "GetChildren";

export function flagged() {
	const a = players.GetPlayers();
	const b = game.GetService("Players").GetPlayers();
	const c = more.GetPlayers();
	const d = crossed.GetPlayers();
	const e = maybe!.GetPlayers();
	const f = (players).GetPlayers();
	const g = players[GetPlayers]();
	const h = players?.GetPlayers();
	return [a, b, c, d, e, f, g, h];
}

export function left() {
	const Players = new Instance("Part");
	const a = Players.GetChildren();
	const b = folder.GetChildren();
	const c = less.GetChildren();
	const d = mine.GetChildren();
	const e = anything.GetChildren();
	const f = either.GetChildren();
	const g = maybe.GetChildren();
	const h = maybe?.GetChildren();
	const i = players.GetPlayers();
	return [a, b, c, d, e, f, g, h, i];
}

export function generic<T extends Players, U>(t: T, u: U, w: T | undefined) {
	t.GetPlayers();
	u.GetChildren();
	w.GetChildren();
	w!.GetPlayers();
}
