// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import starlight from "@astrojs/starlight";
import { darkTheme, lightTheme } from "./src/lib/code-themes.mjs";
import checkPages from "./src/lib/check-pages.mjs";
import { changed } from "./src/lib/dates.mjs";
import markdownPages from "./src/lib/markdown-pages.mjs";
import noPlumbing from "./src/lib/no-plumbing.mjs";
import { sidebar } from "./src/lib/sidebar.mjs";

// The address the site lives at, for absolute links such as the social preview. SITE_URL names another.
const site = process.env.SITE_URL || "https://bloodmoon-rbx.dev";

export default defineConfig({
	site,
	trailingSlash: "always",
	build: { format: "directory" },
	// Pages that moved. Each is a small page of its own in dist/, which sends the reader on.
	redirects: {
		"/docs/": "/docs/introduction/",
		"/docs/first-project/": "/docs/first-game/",
		"/docs/rojo/": "/docs/studio/",
	},
	image: { service: { entrypoint: "astro/assets/services/noop" } },
	integrations: [
		sitemap({
			serialize: (item) => ({ ...item, lastmod: changed(new URL(item.url).pathname) }),
		}),
		starlight({
			title: "Bloodmoon",
			description: "A TypeScript to Luau compiler for Roblox, written in Blood. The same Luau as roblox-ts, Flamework included.",
			logo: {
				light: "./src/assets/brand/lockup.svg",
				dark: "./src/assets/brand/lockup-dark.svg",
				alt: "Bloodmoon",
				replacesTitle: true,
			},
			favicon: "/favicon.svg",
			head: [
				{ tag: "link", attrs: { rel: "icon", href: "/favicon.ico", sizes: "32x32" } },
				{ tag: "link", attrs: { rel: "apple-touch-icon", href: "/apple-touch-icon.png" } },
			],
			disable404Route: true,
			lastUpdated: false,
			pagefind: true,
			customCss: ["./src/styles/fonts.css", "./src/styles/tokens.css", "./src/styles/page.css", "./src/styles/docs.css"],
			expressiveCode: {
				themes: [darkTheme, lightTheme],
				useStarlightDarkModeSwitch: true,
				useStarlightUiThemeColors: false,
				styleOverrides: {
					borderRadius: "6px",
					borderColor: "var(--bm-line)",
					codeFontFamily: "var(--bm-font-mono)",
					codeFontSize: "0.875rem",
					codeLineHeight: "1.6",
					uiFontFamily: "var(--bm-font-sans)",
					frames: {
						shadowColor: "transparent",
						editorActiveTabIndicatorTopColor: "var(--bm-red)",
						editorTabBarBackground: "var(--bm-sunk)",
						editorActiveTabBackground: "var(--bm-raised)",
						terminalTitlebarBackground: "var(--bm-sunk)",
						terminalBackground: "var(--bm-raised)",
						frameBoxShadowCssValue: "none",
					},
				},
			},
			components: {
				Banner: "./src/components/docs/Banner.astro",
				Header: "./src/components/docs/Header.astro",
				PageTitle: "./src/components/docs/PageTitle.astro",
				Pagination: "./src/components/docs/Pagination.astro",
				Sidebar: "./src/components/docs/Sidebar.astro",
				ThemeSelect: "./src/components/ThemeToggle.astro",
				Footer: "./src/components/docs/Footer.astro",
				Head: "./src/components/docs/Head.astro",
				SkipLink: "./src/components/docs/SkipLink.astro",
			},
			sidebar,
		}),
		markdownPages(),
		noPlumbing(),
		checkPages(),
	],
});
