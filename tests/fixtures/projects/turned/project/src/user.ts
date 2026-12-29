import type { OnInit as Mine } from "./mine";
import type { OnInit as Theirs } from "./theirs";

// Which of the two stays in the list, and says how it is called, hangs on where their files stand alone.
export function run(mine: Mine, theirs: Theirs) {
	for (const each of [mine, theirs]) each.onInit();
	const some = math.random() > 0.5 ? theirs : mine;
	some.onInit();
}
