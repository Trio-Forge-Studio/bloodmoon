// The order of names that several namespaces and both sides share.
import { Networking } from "@flamework/networking";

type Early = "zeta" | "bought";
const first: Early = "zeta";
print(first, "sold" as "sold" | "kept");

interface ToServer {
	sold(): void;
	zeta(): void;
	alpha(kind: "x" | "alpha" | "bought"): void;
	shared: { one(): void; sold(): void };
	mine: { two(): void };
	middle: { deep: { b(): void; a(): void }; other: { c(): void } };
}
interface ToClient {
	kept(): void;
	alpha(): void;
	bought(): void;
	yours: { three(): void };
	middle: { other: { d(): void }; last: { e(): void } };
	shared: { sold(): void; one(): void; zero(): void };
}
interface Extended extends ToServer {
	more(): void;
	earlier: { f(): void };
}

const events = Networking.createEvent<ToServer, ToClient>();
export const server = events.createServer({});
export const client = events.createClient({});
export const extended = Networking.createEvent<Extended, ToClient>().createServer({});
export const swapped = Networking.createEvent<ToClient, ToServer>().createServer({});
