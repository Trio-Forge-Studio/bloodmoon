// @ts-check
// The pages of the documentation, in the order a reader sees them: the sidebar, the tabs above it, the list on
// /docs/, and llms.txt.

/** @typedef {{ label: string, slug: string, about: string }} Page */

/** `about` says in a few words what one finds there, for the list on /docs/. @param {string} label @param {string} slug @param {string} about @returns {Page} */
const page = (label, slug, about) => ({ label, slug: `docs/${slug}`, about });

/** @type {{ label: string, about: string, items: Page[] }[]} */
export const pages = [
	{
		label: "Get started",
		about: "From nothing to a game in Studio.",
		items: [
			page("Install", "installation", "Add Bloodmoon to a project"),
			page("Your first game", "first-game", "A tutorial, from an empty folder"),
			page("Publish your game", "publish", "And update it, or go back"),
			page("Migrate a game", "from-roblox-ts", "Coming from roblox-ts"),
		],
	},
	{
		label: "Commands",
		about: "What to type, with every option.",
		items: [
			page("All commands", "commands", "One line each, and the exit codes"),
			page("init", "commands/init", "Start a new game"),
			page("build", "commands/build", "Compile TypeScript to Luau"),
			page("watch", "commands/watch", "Rebuild on every save"),
			page("lint", "commands/lint", "Find and fix mistakes"),
			page("fmt", "commands/fmt", "Format your code"),
			page("test", "commands/test", "Run tests without Studio"),
			page("trace", "commands/trace", "Find the line of an error"),
			page("pack", "commands/pack", "Build a place or model file"),
			page("tree", "commands/tree", "Types for the instances in your game"),
			page("sourcemap", "commands/sourcemap", "Map files to instances"),
			page("serve", "commands/serve", "Sync to Studio (experimental)"),
			page("studio", "commands/studio", "The plugin for Studio (experimental)"),
			page("lsp", "commands/lsp", "The language server for editors"),
			page("docs", "commands/docs", "Read these pages in the terminal"),
		],
	},
	{
		label: "Configuration",
		about: "Every file, and every option in it.",
		items: [
			page("Overview", "configuration", "Which file configures what"),
			page("bloodmoon.json", "configuration/bloodmoon-json", "Lint and format options"),
			page("tsconfig.json", "configuration/tsconfig", "Required and supported options"),
			page("default.project.json", "configuration/rojo-project", "Where files go in Roblox"),
			page("Project types", "configuration/project-types", "Game, model or package"),
		],
	},
	{
		label: "Lint rules",
		about: "What each rule finds, with an example.",
		items: [
			page("All rules", "rules", "Search by name or description"),
			page("Disable a rule", "rules/disable", "In the project, a file or a line"),
			page("Custom rules", "rules/custom", "Write rules for your own project"),
			page("Custom rule examples", "rules/examples", "Ready to copy, for Roblox"),
		],
	},
	{
		label: "Language",
		about: "How TypeScript compiles to Luau.",
		items: [
			page("Overview", "typescript-to-luau", "TypeScript and Luau, side by side"),
			page("Conditions", "language/conditions", "Truthiness of `0`, `\"\"` and `undefined`"),
			page("Numbers and strings", "language/numbers-and-strings", "Operators, template literals, methods"),
			page("Arrays, maps and sets", "language/collections", "`size()`, `push`, `pairs`"),
			page("Loops", "language/loops", "`for`, `for of`, ranges"),
			page("Functions", "language/functions", "Multiple return values, `LuaTuple`"),
			page("Classes and enums", "language/classes", "How they compile"),
			page("Promises and errors", "language/promises", "`async`, `await`, `try`"),
			page("Files and imports", "language/imports", "Modules, services, packages"),
			page("Roblox types", "language/roblox", "Instances, events, `Vector3`"),
			page("Differences from JavaScript", "language/differences", "What does something else in Roblox"),
		],
	},
	{
		label: "Library",
		about: "Functions for your game, from `bloodmoon/...`.",
		items: [
			page("Overview", "library", "What is in it, and what to import"),
			page("Random numbers", "library/random", "Weights, seeds, bad luck protection"),
			page("Move and round", "library/maths", "`roundTo`, `moveTowards`, `damp`"),
			page("Curves", "library/curves", "Tracks, roads and camera paths"),
			page("match", "library/match", "One value for each case"),
			page("Check a value", "library/check", "`is<T>(value)`, and types with limits"),
			page("Values of the build", "library/build", "`.env` and the version, written in at build time"),
		],
	},
	{
		label: "Integrations",
		about: "The tools and packages around it.",
		items: [
			page("Studio and Rojo", "studio", "Sync your game to Studio"),
			page("Your map", "map", "In the place or in the project"),
			page("Images and sounds", "images-and-sounds", "Upload them, and use their IDs"),
			page("Save player data", "save-data", "Data stores, without losing a save"),
			page("Server and players", "remotes", "Send messages with a `RemoteEvent`"),
			page("Packages from npm", "packages", "Install and import them"),
			page("Flamework", "flamework", "Built in, and how to enable it"),
			page("React", "react", "UI with JSX"),
			page("Jest and TestEZ", "integrations/tests", "Write tests, and which Roblox APIs work"),
			page("Transformers", "transformers", "The supported ones"),
			page("ESLint and Prettier", "integrations/eslint-and-prettier", "Use them together, or switch"),
			page("Editors", "integrations/editors", "VS Code extension, format on save"),
			page("Coding agents", "integrations/coding-agents", "A skill for Claude Code and others"),
			page("GitHub Actions", "github-actions", "Build, lint and test in CI"),
		],
	},
	{
		label: "What works",
		about: "What to rely on, and what is missing.",
		items: [
			page("What you can rely on", "compatibility", "Packages, Flamework, and how we test"),
			page("Limits", "limits", "What does not work yet"),
			page("Order of Flamework lists", "flamework-order", "Update a game that packs data"),
			page("Speed", "speed", "Benchmarks and method"),
		],
	},
	{
		label: "Help",
		about: "When something is wrong.",
		items: [
			page("Error messages", "errors", "What they mean and how to fix them"),
			page("Common problems", "problems", "And how to solve them"),
			page("Report a problem", "report", "What to include"),
			page("Contributing", "contributing", "Work on Bloodmoon itself"),
		],
	},
];

/** The same for Starlight, which wants to know no more. */
export const sidebar = pages.map(({ label, items }) => ({ label, items: items.map(({ label, slug }) => ({ label, slug })) }));
