// Events and functions, with the guards of what they receive.
import { Networking } from "@flamework/networking";

interface ClientToServer {
	buy(item: string, count: number): void;
	move: Networking.Unreliable<(to: Vector3) => void>;
	chat: { say(text: string, ...rest: string[]): void };
}
interface ServerToClient {
	bought(item: string): void;
}
interface ServerFunctions {
	ask(question: string): number;
}
interface ClientFunctions {
	reply(): string | undefined;
}

export const GlobalEvents = Networking.createEvent<ClientToServer, ServerToClient>();
export const GlobalFunctions = Networking.createFunction<ServerFunctions, ClientFunctions>();
export const Events = GlobalEvents.createServer({});
export const Functions = GlobalFunctions.createServer({ defaultTimeout: 5 });

Events.buy.connect((player, item, count) => print(player, item, count));
Events.chat.say.connect((player, text) => print(player, text));
