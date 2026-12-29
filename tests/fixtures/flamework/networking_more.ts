// Middleware, namespaces and functions of networking.
import { Networking } from "@flamework/networking";

interface ToServer {
	buy(item: string, count?: number): void;
	"two words"(at: Vector3): void;
	chat: { say(text: string, ...rest: string[]): void; deep: { leave(): void } };
}
interface ToClient {
	bought(item: { name: string; price: number }): void;
	chat: { said(from: Player, text: string): void };
}
interface AskServer {
	ask(question: string, urgent?: boolean): number | undefined;
	shop: { price(item: "a" | "b"): number };
}
interface AskClient {
	ready(): boolean;
}

const events = Networking.createEvent<ToServer, ToClient>();
const functions = Networking.createFunction<AskServer, AskClient>();

const log: Networking.EventMiddleware<[text: string, ...rest: string[]]> = (processNext, event) => {
	print(event.name);
	return (player, ...args) => processNext(player, ...args);
};

const server = events.createServer({
	// Only for testing.
	disableIncomingGuards: true,
	middleware: {
		buy: [(processNext) => (player, item, count) => processNext(player, item, count)],
		"two words": [],
		// Under a namespace.
		chat: { say: [log], deep: { leave: [] } },
	},
});
const client = events.createClient({ ["middleware"]: { bought: [] } });
const asks = functions.createServer({ middleware: { ask: [], shop: { price: [] } }, warnOnInvalidGuards: false });
const answers = functions.createClient({});

server.bought.fire([], { name: "a", price: 1 });
server.chat.said.broadcast(undefined!, "b");
server.chat.deep.leave.connect((player) => print(player));
server["two words"].connect((player, at) => print(player, at));
client.buy.fire("a");
client.chat.say("a", "b", "c");
client.bought.connect(({ name, price }) => print(name, price));
asks.ask.setCallback((player, question, urgent) => (urgent ? question.size() : undefined));
asks.shop.price.setCallback((player, item) => (item === "a" ? 1 : 2));
asks.ready.invoke(undefined!).then((ready) => print(ready));
answers.shop.price.invoke("a").then((price) => print(price));
