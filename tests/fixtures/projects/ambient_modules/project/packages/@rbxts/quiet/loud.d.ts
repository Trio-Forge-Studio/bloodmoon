declare module "@rbxts/quiet" {
	import { Slot } from "@rbxts/shelf";
	import type * as shelf from "@rbxts/shelf/index";
	const hidden: number;
	const quiet: string;
	const slot: Slot;
	type Tools = typeof shelf.Tools;
	export { quiet, slot as place, Tools };
	export default hidden;
}
