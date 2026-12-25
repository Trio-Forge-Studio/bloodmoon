import type { Basket } from "./basket";

export interface Order {
	basket?: Basket;
	last: "fig" | "apple";
}
