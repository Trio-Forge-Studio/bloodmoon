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
			soon("build", "commands/build", "Turn TypeScript into Luau"),
			soon("watch", "commands/watch", "Build again at each save"),
			page("lint", "commands/lint", "Find and repair mistakes"),
			soon("fmt", "commands/fmt", "Give all files one layout"),
			soon("test", "commands/test", "Run tests without Studio"),
			soon("pack", "commands/pack", "Make a place or a model"),
			soon("sourcemap", "commands/sourcemap", "Say which file is which instance"),
			soon("serve", "commands/serve", "Connect to Studio, a trial"),
			soon("docs", "commands/docs", "Read these pages in the terminal"),
		],
	},
	{
		label: "Configuration",
		about: "Every file, and every setting in it.",
		items: [
			page("Which file does what", "configuration", "The four files of a project"),
			page("bloodmoon.json", "configuration/bloodmoon-json", "Settings of lint and fmt"),
			soon("tsconfig.json", "configuration/tsconfig", "What it must say, and what may differ"),
			soon("default.project.json", "configuration/rojo-project", "Where files go in Roblox"),
			soon("Project types", "configuration/project-types", "Game, model or package"),
		],
	},
	{
		label: "Lint rules",
		about: "What each rule finds, with an example.",
		items: [
			soon("All rules", "rules", "Search by name or by what it finds"),
			soon("Turn a rule off", "rules/turn-off", "For the project, a file or a line"),
			soon("Write your own", "rules/your-own", "Forbid what only your game forbids"),
			soon("Rules to copy", "rules/to-copy", "Ready-made ones for Roblox"),
		],
	},
	{
		label: "Language",
		about: "How each piece of TypeScript comes out.",
		items: [
			page("Overview", "typescript-to-luau", "TypeScript and Luau, side by side"),
			soon("Conditions", "language/conditions", "0, empty texts and `undefined`"),
			soon("Numbers and texts", "language/numbers-and-texts", "Operators, templates, methods"),
			soon("Arrays, maps and sets", "language/collections", "`size()`, `push`, `pairs`"),
			soon("Loops", "language/loops", "`for`, `for of`, ranges"),
			soon("Functions", "language/functions", "Several values, `LuaTuple`"),
			soon("Classes and enums", "language/classes", "And what they cost"),
			soon("Promises and errors", "language/promises", "`async`, `try`, waiting"),
			soon("Files and imports", "language/imports", "Modules, services, packages"),
			soon("Roblox types", "language/roblox", "Instances, events, `Vector3`"),
		],
	},
	{
		label: "Integrations",
		about: "The tools and packages around it.",
		items: [
			page("Studio and Rojo", "studio", "See your changes in Studio"),
			page("Packages from npm", "packages", "Install and import them"),
			page("Flamework", "flamework", "Built in, how to turn it on"),
			page("React", "react", "Interfaces, with JSX"),
			soon("Jest and TestEZ", "integrations/tests", "Writing tests, what Roblox has there"),
			page("Transformers", "transformers", "Those that are built in"),
			soon("ESLint and Prettier", "integrations/eslint-and-prettier", "Beside them, or instead"),
			soon("Editors", "integrations/editors", "Format and lint while you type"),
			page("GitHub Actions", "github-actions", "Check every push"),
		],
	},
	{
		label: "Compatibility",
		about: "What fits, what differs, what is missing.",
		items: [
			soon("With roblox-ts", "compatibility", "What is the same, and what is not"),
			page("Limits", "limits", "What does not work yet"),
			page("Speed", "speed", "The benchmark, and how it is made"),
		],
	},
	{
		label: "Help",
		about: "When something is wrong.",
		items: [
			page("Error messages", "errors", "What each one means"),
			page("Common problems", "problems", "And how to get out of them"),
			page("Report a problem", "report", "So that we can repair it"),
			page("Contributing", "contributing", "Work on Bloodmoon itself"),
		],
	},
];

/** The same for Starlight, which wants to know no more. */
export const sidebar = pages.map(({ label, items }) => ({ label, items: items.map((p) => ("slug" in p ? { label: p.label, slug: p.slug } : { label: p.label, link: p.link })) }));
