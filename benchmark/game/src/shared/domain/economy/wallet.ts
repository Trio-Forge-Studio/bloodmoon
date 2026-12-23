import { Wallet } from "../../types/player-data";
import { Currency, Price } from "../../types/shop";
import { err, ok, Result } from "../../util/result";

/** Coins can pile up to a sensible limit; past it, earnings are lost rather than overflowing. */
export const WALLET_CAP: { readonly [C in Currency]: number } = { coins: 1e12, gems: 1e9 };

export function balanceOf(wallet: Wallet, currency: Currency): number {
	return wallet[currency];
}

export function canAfford(wallet: Wallet, price: Price) {
	return price.amount <= wallet[price.currency];
}

export function deposit(wallet: Wallet, currency: Currency, amount: number): Wallet {
	if (amount <= 0) return wallet;
	return { ...wallet, [currency]: math.min(WALLET_CAP[currency], wallet[currency] + math.floor(amount)) };
}

export function withdraw(wallet: Wallet, price: Price): Result<Wallet, "not-enough-currency" | "bad-price"> {
	if (price.amount < 0 || math.floor(price.amount) !== price.amount) return err("bad-price");
	if (!canAfford(wallet, price)) return err("not-enough-currency");
	return ok({ ...wallet, [price.currency]: wallet[price.currency] - price.amount });
}

/** The total of several prices, one per currency. */
export function totalOf(prices: ReadonlyArray<Price>): Map<Currency, number> {
	const totals = new Map<Currency, number>();
	for (const { currency, amount } of prices) totals.set(currency, (totals.get(currency) ?? 0) + amount);
	return totals;
}

export function priceText({ currency, amount }: Price) {
	return `${amount} ${currency === "coins" ? (amount === 1 ? "coin" : "coins") : amount === 1 ? "gem" : "gems"}`;
}
