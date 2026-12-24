// The parts of the sidebar, which the header shows as tabs, after DocKit's SidebarNav.
import type { StarlightRouteData } from "@astrojs/starlight/route-data";

type Entry = StarlightRouteData["sidebar"][number];
type Group = Extract<Entry, { type: "group" }>;

function firstHref(entry: Entry): string | undefined {
	if (entry.type === "link") return entry.href;
	for (const e of entry.entries) {
		const href = firstHref(e);
		if (href) return href;
	}
	return undefined;
}

function hasCurrent(entry: Entry): boolean {
	return entry.type === "link" ? entry.isCurrent : entry.entries.some(hasCurrent);
}

export function groups(sidebar: Entry[]): { label: string; href: string }[] {
	return sidebar
		.filter((e): e is Group => e.type === "group")
		.map((g) => ({ label: g.label, href: firstHref(g) ?? "/" }));
}

export function currentGroup(sidebar: Entry[]): Group | undefined {
	return sidebar.find((e): e is Group => e.type === "group" && hasCurrent(e));
}
