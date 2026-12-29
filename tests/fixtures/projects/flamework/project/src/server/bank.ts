import { Service } from "@flamework/core";

// Keeps the money.
@Service()
export class Bank {
	public money = 0;
}
