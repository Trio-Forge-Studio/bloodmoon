import type { Both, Far, Has, Item, Left, Middle, Mixed, Own, Right, Twice } from "@rbxts/round";

export function own(a: Has<Own>, b: Own) {
	const c: Own = a;
	const d: Has<Own> = b;
	for (const text of a.list) print(text, a.own(), b.own(), b.has);
	print(c.list.size(), d.list[0], a.has);
	const { list, has } = a;
	return [list, has];
}

export function two(l: Left, r: Right, h: Has<Left>) {
	print(l.left, l.right, l.has, r.left, r.right, r.has);
	return h.left + h.right;
}

export const through = (m: Middle<Far>, f: Far) => m.far + m.middle + f.far + f.middle;
export const parts = (b: Both, m: Mixed) => b.tag + b.mark + b.both + m.given + m.mixed;
export const items = (i: Item<string>, h: Has<Item<string>>) => i.item.size() + h.item.size() + h.same().item.size() + i.same().same().item.size();
export const twice = (t: Twice) => t.twice + t.late;
