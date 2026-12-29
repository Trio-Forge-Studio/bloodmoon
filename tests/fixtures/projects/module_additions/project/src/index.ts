import Element from "@rbxts/element";
import { install } from "@rbxts/plugin";
import make, { Events, Extra, Options, Pair, plugged, Tools, version, World } from "@rbxts/world";
import { Added, here, names, ToClient, ToServer } from "./common";

declare module "@rbxts/world" {
	interface Options { size: number }
	interface Events { stop(why: string): void }
	namespace Tools {
		function second(): string;
		interface Tool { size: number }
	}
}
declare module "@rbxts/element" {
	interface Attributes { color?: string }
}

const world = new World<number>("a");
for (const x of world.plug(2)) print(x);
install(make());
print(new Extra().extra, plugged, version, Tools.first(), Tools.second());
const options: Options = { deep: true, size: 1 };
const pair: Pair<string> = ["a", options];
const tool: Tools.Tool = { name: "a", size: 2 };
export function hear(events: Events) {
	events.start();
	events.stop("done");
}
const send: ToServer = { move: by => print(by + 1) };
const take: ToClient = { ping: () => {}, sync: ({ list }) => print(list.size()) };
const added: Added = { here, names: "sync" };
print(pair[0], tool.size, send, take, added, names);
print(Element.create("a", { key: "b", color: "red" }).color);
