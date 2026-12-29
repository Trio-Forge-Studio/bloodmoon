// The small examples of the website's page "How TypeScript becomes Luau". Each stands alone there.

export function describeItem(name: string, count: number) {
	const doubled = count * 2;
	return `${name} x${doubled}`;
}

export function swapSpeeds(slow: number, fast: number) {
	let speed = slow;
	speed += 5;
	speed = speed !== fast ? fast : slow;
	return speed;
}

export function canBuy(coins: number, price: number, isOpen: boolean) {
	return isOpen && !(coins < price);
}

export function labelCoins(coins: number) {
	if (coins) return "rich";
	return "poor";
}

export function labelOwner(owner: { name: string } | undefined) {
	if (owner) return owner.name;
	return "nobody";
}

export function firstAndLast(names: string[]) {
	const first = names[0];
	const last = names[names.size() - 1];
	return `${first}, ${last}`;
}

export function addAndRemove(names: string[]) {
	names.push("moon");
	names.remove(0);
	return names.size();
}

export function doubleAll(scores: number[]) {
	return scores.map((score) => score * 2);
}

export function winners(scores: number[]) {
	return scores.filter((score) => score > 10);
}

export function joinLists(mine: string[], yours: string[]) {
	return [...mine, "and", ...yours];
}

export function countCoins(name: string) {
	const coins = new Map<string, number>();
	coins.set(name, 10);
	coins.set(name, (coins.get(name) ?? 0) + 5);
	return coins.get(name);
}

export function meet(name: string) {
	const seen = new Set<string>();
	seen.add(name);
	return seen.has(name);
}

export function healPlayer(stats: { health: number; shield: number }) {
	const healed = { ...stats, health: 100 };
	return healed;
}

export function shout(text: string) {
	return `${text.upper()}! (${text.size()})`;
}

export function splitWords(text: string) {
	const words = text.split(" ");
	return words.join("-");
}

export function sumAll(scores: number[]) {
	let sum = 0;
	for (const score of scores) {
		sum += score;
	}
	return sum;
}

export function countDown() {
	for (let i = 3; i > 0; i--) {
		print(i);
	}
}

export function eachScore(scores: Map<string, number>) {
	for (const [name, score] of scores) {
		print(name, score);
	}
}

export function teamName(player?: { team?: { name: string } }) {
	return player?.team?.name ?? "no team";
}

export function greet(name = "friend") {
	return `Hello, ${name}`;
}

type Drop = "coin" | "gem" | "bone";

export function worth(drop: Drop) {
	switch (drop) {
		case "coin":
			return 1;
		case "gem":
			return 50;
		default:
			return 0;
	}
}

export class Sword {
	static made = 0;
	private uses = 0;

	constructor(readonly damage: number) {
		Sword.made += 1;
	}

	swing() {
		this.uses += 1;
		return this.damage;
	}
}

export class FireSword extends Sword {
	swing() {
		return super.swing() + 5;
	}
}

export function fight() {
	const sword = new FireSword(10);
	return sword.swing();
}

enum Rarity {
	Common,
	Rare,
}

export function isRare(rarity: Rarity) {
	return rarity === Rarity.Rare;
}

const enum Limit {
	Players = 12,
}

export function hasRoom(players: number) {
	return players < Limit.Players;
}

export async function loadCoins(load: () => Promise<number>) {
	const coins = await load();
	return coins + 1;
}

export function trySave(save: () => void) {
	try {
		save();
	} catch (problem) {
		warn("Not saved:", problem);
	}
}

export function minAndMax(a: number, b: number): LuaTuple<[number, number]> {
	return $tuple(math.min(a, b), math.max(a, b));
}

export function spread(a: number, b: number) {
	const [low, high] = minAndMax(a, b);
	return high - low;
}
