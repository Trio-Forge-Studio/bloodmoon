declare const Players: Players;
declare const players: Players;
declare const GetChildren: "GetChildren";
declare const holder: { Players: Players };

export function flagged() {
	for (const player of Players.GetChildren()) {
	}
	const a = Players.GetChildren();
	const b = (Players).GetChildren();
	const c = Players?.GetChildren();
	const d = (Players.GetChildren)();
	const e = Players[GetChildren]();
	const f = Players
		// all of them
		.GetChildren();
	const g = Players.GetChildren().size();
	const h = Players.GetChildren?.();
	const i = Players[(GetChildren)]();
	Players.GetChildren(1, Players.GetChildren());
	Players . /* all */ GetCh\u0069ldren();
	return [a, b, c, d, e, f, g, h, i];
}

export function left() {
	const a = Players.GetPlayers();
	const b = players.GetChildren();
	const c = game.GetService("Players").GetChildren();
	const d = holder.Players.GetChildren();
	const e = Players["GetChildren"]();
	const f = Players!.GetChildren();
	const g = (Players as Instance).GetChildren();
	const h = Players.GetChildren;
	const i = Players.GetDescendants();
	const j = Players.GetChildren!();
	return [a, b, c, d, e, f, g, h, i, j];
}
