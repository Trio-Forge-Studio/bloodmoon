// What a project or a package adds to the interfaces whose methods are all macros. Nobody calls the
// methods it adds, which roblox-ts has no macro for.
import { bell, Tower } from "@rbxts/bell";

declare global {
	interface String {
		shout: () => string;
		whisper: ((this: string) => string) | undefined;
		never(): string;
	}
	interface ReadonlyArray<T> {
		first: () => T;
		never(): T;
	}
	interface Set<T> {
		some: () => T;
		title: string;
	}
	interface ReadonlyMap<K, V> {
		some: (key: K) => V;
	}
}
interface Line extends Array<number> {
	draw(): void;
	size(): number;
}
interface Bag extends Map<string, number> {
	empty(): void;
	add: (key: string) => void;
}
export function line(l: Line) {
	l.draw();
	return l.size() + l.push(1) + l.first();
}
export function bag(b: Bag) {
	b.empty();
	b.add("a");
	return b.size() + b.some("a");
}
export function text(s: string, set: Set<number>, tower: Tower) {
	return [s.shout(), s.whisper?.(), set.some(), set.title, tower.ring(), tower.size(), tower.ringLike(), bell];
}
