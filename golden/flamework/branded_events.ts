// Records and maps whose keys are brands, as what events and functions take and give.
import { Networking } from "@flamework/networking";

type UserId = string & { readonly brand: 1 };
type Slot = number & { readonly slot: 1 };
interface Sheet {
	title: string;
	[id: UserId]: string;
}
interface ToServer {
	scores(all: Record<UserId, number>): void;
	slots(all: Record<Slot, string>, more?: Partial<Record<UserId, number>>): void;
	mapped(all: { [K in UserId]: number }, sheet: Sheet): void;
	maps(map: Map<UserId, number>, set: Set<Slot>): void;
	lists(all: Array<Record<UserId, number>>, ...rest: Array<Readonly<Record<Slot, number>>>): void;
	bags: { open(all: Record<UserId, Record<Slot, number>>): void };
}
interface ToClient {
	changed(all: Record<UserId | "all", number>): void;
}
interface AskServer {
	read(id: UserId, all: Record<Slot, UserId>): Record<UserId, number>;
}
interface AskClient {
	ready(): Record<Slot, boolean> | undefined;
}

export const events = Networking.createEvent<ToServer, ToClient>();
export const functions = Networking.createFunction<AskServer, AskClient>();

export const server = events.createServer({});
export const client = events.createClient({});
export const answers = functions.createServer({});
export const asks = functions.createClient({});
