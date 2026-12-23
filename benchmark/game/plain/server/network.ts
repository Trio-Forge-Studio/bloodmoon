import { ClientToServerEvents, ClientToServerFunctions, ServerToClientEvents } from "../shared/types/network";
import { createServerEvents, createServerFunctions } from "../shared/remotes";
import { INCOMING_EVENTS, INCOMING_FUNCTIONS, OUTGOING_EVENTS } from "../shared/network";

export const Events = createServerEvents<ClientToServerEvents, ServerToClientEvents>(INCOMING_EVENTS, OUTGOING_EVENTS);
export const Functions = createServerFunctions<ClientToServerFunctions>(INCOMING_FUNCTIONS);
