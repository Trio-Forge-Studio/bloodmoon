// The parts of the documentation with their pages, in the order of the sidebar (sidebar.mjs).
import { getCollection } from "astro:content";
import { pages as all } from "./sidebar.mjs";

export async function parts() {
	const pages = new Map((await getCollection("docs")).map((p) => [p.id, p]));
	return all.map(({ label, items }) => ({
		label,
		pages: items.filter((p) => "slug" in p).map(({ label: name, slug }) => {
			const page = pages.get(slug);
			if (!page) throw new Error(`there is no page ${slug}`);
			return { name, slug, path: `/${slug}/`, title: page.data.title, description: page.data.description! };
		}),
	}));
}
