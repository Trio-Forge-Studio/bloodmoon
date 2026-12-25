import { Flamework } from "@flamework/core";
import type { Order } from "../shared/shop";
import type { Stall } from "../shared/stall";

// This file is read before those of its types, as it imports Flamework. The properties of an
// interface get their types one after the other, so that "apple" comes before "fig".
export const isOrder = Flamework.createGuard<Order>();

// Here "saw" comes before "awl", though another file adds to the interface.
export const isStall = Flamework.createGuard<Stall>();
