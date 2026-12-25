// @ts-check
// The pages of the documentation, in the order a reader sees them: the sidebar, the tabs above it, and llms.txt.

/** @param {string} label @param {string} slug */
const page = (label, slug) => ({ label, slug: `docs/${slug}` });

export const sidebar = [
	{
		label: "Start",
		items: [
			page("What Bloodmoon is", "introduction"),
			page("Install", "installation"),
			page("Your first game", "first-game"),
			page("Move an existing game", "from-roblox-ts"),
		],
	},
	{
		label: "Every day",
		items: [
			page("Build and watch", "build-and-watch"),
			page("See it in Studio", "studio"),
			page("Test your code", "test"),
			page("Find mistakes", "lint"),
			page("Format your code", "format"),
			page("Packages from npm", "packages"),
			page("Flamework", "flamework"),
			page("UI with React", "react"),
			page("Places, models and sourcemaps", "places"),
			page("Build on GitHub Actions", "github-actions"),
		],
	},
	{
		label: "Understand",
		items: [
			page("How TypeScript becomes Luau", "typescript-to-luau"),
			page("What is different, what is missing", "limits"),
			page("How fast it is", "speed"),
		],
	},
	{
		label: "Look up",
		items: [
			page("Command line", "command-line"),
			page("Configuration", "configuration"),
			page("Error messages", "errors"),
			page("Transformers", "transformers"),
		],
	},
	{
		label: "Help",
		items: [
			page("Common problems", "problems"),
			page("Report a difference", "report"),
			page("Contributing", "contributing"),
		],
	},
];
