import { Networking } from "@flamework/networking";
import {
	ClientToServerEvents,
	ClientToServerFunctions,
	ServerToClientEvents,
	ServerToClientFunctions,
} from "./types/network";

export const GlobalEvents = Networking.createEvent<ClientToServerEvents, ServerToClientEvents>();
export const GlobalFunctions = Networking.createFunction<ClientToServerFunctions, ServerToClientFunctions>();
