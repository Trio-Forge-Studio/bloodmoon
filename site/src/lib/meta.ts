// What search engines, chat programs and social sites read about a page: components/Meta.astro writes it.
import { changed } from "./dates.mjs";
import { docs, npm, profiles, repo } from "./site";
import { version } from "./source";

export const siteName = "Bloodmoon";
export const siteDescription = "A toolchain for making Roblox games in TypeScript. It builds, finds mistakes, formats, tests and packs, in one program.";

export interface Picture {
	path: string;
	alt: string;
}
/** All social pictures have this size. */
export const pictureSize = { width: 1280, height: 640 };
export const socialPreview: Picture = { path: "/social-preview.png", alt: "Bloodmoon, a red moon that drips. TypeScript to Luau, for Roblox." };

/** What a page of the documentation has besides. */
export interface Article {
	/** The title as the page shows it. */
	title: string;
	/** The way to the page, without the page itself. */
	above: { name: string; path: string }[];
	/** The page's MDX, to find questions in. */
	body: string;
}

/** The text of a piece of MDX without its marks. */
const plain = (md: string) =>
	md
		.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
		.replace(/[`*]/g, "")
		.replace(/\s+/g, " ")
		.trim();

/** The titles of `body`, those inside its parts, that are questions, each with the text under it. */
export function questions(body: string): { question: string; answer: string }[] {
	return body
		.split(/^(?=#{2,4} )/m)
		.map((part) => /^### (.+\?)\n+([\s\S]+)$/.exec(part))
		.filter((m) => m !== null)
		.map(([, question, answer]) => ({ question: plain(question), answer: plain(answer) }));
}

/** The page and what it is about, in the words of schema.org: one graph, whose parts name each other. */
export function graph(site: URL, page: { path?: string; title: string; description: string; picture: Picture; article?: Article }) {
	const at = (path: string) => new URL(path, site).href;
	const id = (name: string) => ({ "@id": at(`/#${name}`) });
	const license = `${repo}/blob/main/LICENSE`;
	const nodes: Record<string, unknown>[] = [
		{ "@type": "WebSite", ...id("website"), url: at("/"), name: siteName, description: siteDescription, inLanguage: "en", publisher: id("publisher"), about: id("software") },
		{ "@type": "Organization", ...id("publisher"), name: "Trio Forge Studio", url: profiles.publisher[0], sameAs: profiles.publisher },
		{
			"@type": "Organization",
			...id("bloodmoon"),
			name: siteName,
			url: at("/"),
			logo: { "@type": "ImageObject", ...id("logo"), url: at("/icon-512.png"), contentUrl: at("/icon-512.png"), width: 512, height: 512, caption: siteName },
			parentOrganization: id("publisher"),
			sameAs: profiles.bloodmoon,
		},
		{
			"@type": "SoftwareApplication",
			...id("software"),
			name: siteName,
			description: siteDescription,
			url: at("/"),
			image: at(socialPreview.path),
			applicationCategory: "DeveloperApplication",
			operatingSystem: "Windows (x64), Linux (x64, arm64), macOS (arm64)",
			softwareVersion: version,
			creativeWorkStatus: "Prototype",
			isAccessibleForFree: true,
			offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
			license,
			downloadUrl: npm,
			installUrl: at(docs.installation),
			releaseNotes: `${repo}/blob/main/CHANGELOG.md`,
			softwareHelp: { "@type": "WebPage", url: at(docs.home) },
			author: id("bloodmoon"),
			publisher: id("publisher"),
		},
		{
			"@type": "SoftwareSourceCode",
			...id("source"),
			name: siteName,
			description: siteDescription,
			codeRepository: repo,
			programmingLanguage: { "@type": "ComputerLanguage", name: "Blood", url: "https://github.com/anomalyco/blood" },
			license,
			targetProduct: id("software"),
			author: id("bloodmoon"),
			publisher: id("publisher"),
		},
	];
	if (!page.path) return { "@context": "https://schema.org", "@graph": nodes };

	const url = at(page.path);
	const about = {
		url,
		name: page.title,
		description: page.description,
		inLanguage: "en",
		isPartOf: id("website"),
		about: id("software"),
		image: { "@type": "ImageObject", url: at(page.picture.path), ...pictureSize, caption: page.picture.alt },
		dateModified: changed(page.path),
	};
	if (!page.article) return { "@context": "https://schema.org", "@graph": [...nodes, { "@type": "WebPage", "@id": `${url}#page`, ...about }] };

	const { title, above, body } = page.article;
	nodes.push({
		// The page and the article are one: only a page has a breadcrumb.
		"@type": ["WebPage", "TechArticle"],
		"@id": `${url}#page`,
		...about,
		headline: title,
		breadcrumb: { "@id": `${url}#breadcrumb` },
		author: id("bloodmoon"),
		publisher: id("publisher"),
	});
	nodes.push({
		"@type": "BreadcrumbList",
		"@id": `${url}#breadcrumb`,
		// The first page of the documentation is also where "Documentation" leads: each place stands once.
		itemListElement: [...above.filter((p) => p.path !== page.path), { name: title, path: page.path }].map((p, i) => ({
			"@type": "ListItem",
			position: i + 1,
			name: p.name,
			item: at(p.path),
		})),
	});
	// One question among other titles makes no page of questions.
	const asked = questions(body);
	if (asked.length >= 5) {
		nodes.push({
			"@type": "FAQPage",
			"@id": `${url}#questions`,
			url,
			name: page.title,
			isPartOf: { "@id": `${url}#page` },
			mainEntity: asked.map((q) => ({ "@type": "Question", name: q.question, acceptedAnswer: { "@type": "Answer", text: q.answer } })),
		});
	}
	return { "@context": "https://schema.org", "@graph": nodes };
}
