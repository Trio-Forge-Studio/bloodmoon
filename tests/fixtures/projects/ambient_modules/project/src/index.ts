import { Books, Frame, Ladder, Lamps, Side, Tools, label, level } from "@rbxts/shelf";
import type { Label, Slot } from "@rbxts/shelf";
import make, * as shelf from "@rbxts/shelf";
import quiet, { place, quiet as loud } from "@rbxts/quiet";
import type { Tools as Kit } from "@rbxts/quiet";
import type { Shape } from "made-up";
import type { Pattern } from "made-of";
import { Added } from "./add";

export { Ladder, Books as Library } from "@rbxts/shelf";
export type Whole = typeof import("@rbxts/shelf").Ladder;

export const climbed = Ladder.climb(Books.count + level);
export const lamps = Lamps.map((lamp) => lamp.bright);
export const first = Tools.first;
const kit: Kit = Tools;
const shape: Shape = { area: Side.Right };
const pattern: Pattern = "p";
const slot: Slot = { index: 1 };
const named: Label = label("a");
const frame = new Frame(Side.Left);
const added: Added = { text: "a", size: Ladder, more: [place] };
if (quiet && loud) print(kit.first, shape.area, pattern, slot.index, named.size.climb(1), frame.side, added.more[0].index);
for (const lamp of shelf.Lamps) print(lamp.bright, shelf.Books.count);
import("@rbxts/shelf").then((all) => print(all.Ladder.climb(1), all.Lamps.size()));
