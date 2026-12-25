declare const Players: Players;
declare const players: Players;
declare const GetChildren: "GetChildren";
declare const holder: { Players: Players };

export function flagged() {
	for (const player of Players.GetPlayers()) {
	}
	const a = Players.GetPlayers();
	const b = (Players).GetPlayers();
	const c = Players?.GetPlayers();
	const d = (Players.GetPlayers)();
	const e = Players[GetPlayers]();
	const f = Players
		// all of them
		.GetPlayers();
	const g = Players.GetPlayers().size();
	const h = Players.GetPlayers?.();
	const i = Players[(GetPlayers)]();
	Players.GetPlayers(1, Players.GetPlayers());
	Players . /* all */ GetPlayers();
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
