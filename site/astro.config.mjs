// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import { darkTheme, lightTheme } from "./src/lib/code-themes.mjs";
import noPlumbing from "./src/lib/no-plumbing.mjs";

// The address the site will live at, once the owner picks one. Only used for absolute links
// such as the social preview; the site works anywhere without it.
const site = process.env.SITE_URL || undefined;

/** @param {string} label @param {string} slug */
const page = (label, slug) => ({ label, slug: `docs/${slug}` });

export default defineConfig({
	site,
	trailingSlash: "always",
	build: { format: "directory" },
	image: { service: { entrypoint: "astro/assets/services/noop" } },
	integrations: [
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
				{ tag: "meta", attrs: { name: "theme-color", content: "#0b0909" } },
				...(site
					? [
							{ tag: /** @type {const} */ ("meta"), attrs: { property: "og:image", content: new URL("/social-preview.png", site).href } },
							{ tag: /** @type {const} */ ("meta"), attrs: { name: "twitter:card", content: "summary_large_image" } },
						]
					: []),
			],
			disable404Route: true,
			lastUpdated: false,
			pagefind: true,
			customCss: ["./src/styles/fonts.css", "./src/styles/tokens.css", "./src/styles/docs.css"],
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
			},
			sidebar: [
				{
					label: "Getting started",
					items: [
						page("Introduction", "introduction"),
						page("Installation", "installation"),
						page("Your first project", "first-project"),
						page("Moving from roblox-ts", "from-roblox-ts"),
					],
				},
				{
					label: "Guides",
					items: [
						page("How TypeScript becomes Luau", "typescript-to-luau"),
						page("Rojo projects", "rojo"),
						page("Flamework", "flamework"),
						page("Transformers", "transformers"),
						page("JSX", "jsx"),
					],
				},
				{
					label: "Reference",
					items: [
						page("Command line", "command-line"),
						page("Configuration", "configuration"),
						page("Error messages", "errors"),
						page("Differences and limits", "limits"),
					],
				},
				{
					label: "Inside",
					items: [page("How it works", "how-it-works"), page("Contributing", "contributing")],
				},
			],
		}),
		noPlumbing(),
	],
});
