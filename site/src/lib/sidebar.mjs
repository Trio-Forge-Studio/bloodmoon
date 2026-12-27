// @ts-check
// The pages of the documentation, in the order a reader sees them: the sidebar, the tabs above it, the list on
// /docs/, and llms.txt.

/** @typedef {{ label: string, slug: string, about: string }} Page */
/** @typedef {{ label: string, link: string, about: string }} Planned */

/** `about` says in a few words what one finds there, for the list on /docs/. @param {string} label @param {string} slug @param {string} about @returns {Page} */
const page = (label, slug, about) => ({ label, slug: `docs/${slug}`, about });
/** A page that is still to be written: only while the new documentation is being made. @param {string} label @param {string} path @param {string} about @returns {Planned} */
const soon = (label, path, about) => ({ label, link: `/docs/${path}/`, about });

/** @type {{ label: string, about: string, items: (Page | Planned)[] }[]} */
export const pages = [
	{
		label: "Get started",
		about: "From nothing to a game in Studio.",
		items: [
			page("Install", "installation", "Add Bloodmoon to a project"),
			page("Your first game", "first-game", "A tutorial, from an empty folder"),
			page("Migrate a game", "from-roblox-ts", "Coming from roblox-ts"),
		],
	},
	{
		label: "Commands",
		about: "What to type, with every option.",
		items: [
			soon("All commands", "commands", "One line each, and the exit codes"),
			soon("build", "commands/build", "Compile TypeScript to Luau"),
			soon("watch", "commands/watch", "Rebuild on every save"),
			page("lint", "commands/lint", "Find and fix mistakes"),
			soon("fmt", "commands/fmt", "Format your code"),
			soon("test", "commands/test", "Run tests without Studio"),
			soon("pack", "commands/pack", "Build a place or model file"),
			soon("sourcemap", "commands/sourcemap", "Map files to instances"),
			soon("serve", "commands/serve", "Sync to Studio (experimental)"),
			soon("docs", "commands/docs", "Read these pages in the terminal"),
		],
	},
	{
		label: "Configuration",
		about: "Every file, and every option in it.",
		items: [
			page("Overview", "configuration", "Which file configures what"),
			page("bloodmoon.json", "configuration/bloodmoon-json", "Lint and format options"),
			soon("tsconfig.json", "configuration/tsconfig", "Required and supported options"),
			soon("default.project.json", "configuration/rojo-project", "Where files go in Roblox"),
			soon("Project types", "configuration/project-types", "Game, model or package"),
		],
	},
	{
		label: "Lint rules",
		about: "What each rule finds, with an example.",
		items: [
			soon("All rules", "rules", "Search by name or description"),
			soon("Disable a rule", "rules/disable", "In the project, a file or a line"),
			soon("Custom rules", "rules/custom", "Write rules for your own project"),
			soon("Custom rule examples", "rules/examples", "Ready to copy, for Roblox"),
		],
	},
	{
		label: "Language",
		about: "How TypeScript compiles to Luau.",
		items: [
			page("Overview", "typescript-to-luau", "TypeScript and Luau, side by side"),
			soon("Conditions", "language/conditions", "Truthiness of `0`, `\"\"` and `undefined`"),
			soon("Numbers and strings", "language/numbers-and-strings", "Operators, template literals, methods"),
			soon("Arrays, maps and sets", "language/collections", "`size()`, `push`, `pairs`"),
			soon("Loops", "language/loops", "`for`, `for of`, ranges"),
			soon("Functions", "language/functions", "Multiple return values, `LuaTuple`"),
			soon("Classes and enums", "language/classes", "How they compile"),
			soon("Promises and errors", "language/promises", "`async`, `await`, `try`"),
			soon("Files and imports", "language/imports", "Modules, services, packages"),
			soon("Roblox types", "language/roblox", "Instances, events, `Vector3`"),
		],
	},
	{
		label: "Integrations",
		about: "The tools and packages around it.",
		items: [
			page("Studio and Rojo", "studio", "Sync your game to Studio"),
			page("Packages from npm", "packages", "Install and import them"),
			page("Flamework", "flamework", "Built in, and how to enable it"),
			page("React", "react", "UI with JSX"),
			soon("Jest and TestEZ", "integrations/tests", "Write tests, and which Roblox APIs work"),
			page("Transformers", "transformers", "The supported ones"),
			soon("ESLint and Prettier", "integrations/eslint-and-prettier", "Use them together, or switch"),
			soon("Editors", "integrations/editors", "Set up your editor"),
			page("GitHub Actions", "github-actions", "Build, lint and test in CI"),
		],
	},
	{
		label: "Compatibility",
		about: "What is the same, and what is missing.",
		items: [
			soon("With roblox-ts", "compatibility", "What matches, and what differs"),
			page("Limits", "limits", "What does not work yet"),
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
export const sidebar = pages.map(({ label, items }) => ({ label, items: items.map((p) => ("slug" in p ? { label: p.label, slug: p.slug } : { label: p.label, link: p.link })) }));
