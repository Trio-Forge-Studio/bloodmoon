// Items that are equal for the function keep the order they had.
interface Player {
	name: string;
	team: number;
}
const players: Player[] = [
	{ name: "a", team: 2 },
	{ name: "b", team: 1 },
	{ name: "c", team: 2 },
	{ name: "d", team: 1 },
	{ name: "e", team: 2 },
	{ name: "f", team: 1 },
	{ name: "g", team: 2 },
	{ name: "h", team: 1 },
];
players.sort((a, b) => a.team < b.team);
print("teams:", players.map((player) => player.team).join(" "));
print("names:", players.map((player) => player.name).join(" "));
export {};
