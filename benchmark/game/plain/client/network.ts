import { ClientToServerEvents, ClientToServerFunctions, ServerToClientEvents } from "../shared/types/network";
import { createClientEvents, createClientFunctions } from "../shared/remotes";
import { INCOMING_EVENTS, INCOMING_FUNCTIONS, OUTGOING_EVENTS } from "../shared/network";
import { keysOf } from "../shared/lifecycle";

export const Events = createClientEvents<ServerToClientEvents, ClientToServerEvents>(
	OUTGOING_EVENTS,
	keysOf(INCOMING_EVENTS),
);
export const Functions = createClientFunctions<ClientToServerFunctions>(keysOf(INCOMING_FUNCTIONS));
