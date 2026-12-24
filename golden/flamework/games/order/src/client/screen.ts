// The second file of the program, but it uses no package, so it is compiled after those that do.
const lost = "abandoned";

export function title(outcome: string) {
	return outcome === lost ? "Left" : "Played";
}
