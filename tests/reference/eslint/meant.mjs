// What ESLint says and Bloodmoon leaves out on purpose, for refresh.mjs and public.mjs.

/**
 * Whether `m` calls a condition always true of which `lua-truthiness` says at the same place that it may be 0, NaN or "".
 * `all` is what ESLint found in the file, also what comments silence.
 */
export const isContradicted = (m, all) =>
	m.ruleId === "@typescript-eslint/strict-boolean-expressions" &&
	m.message === "Unexpected object value in conditional. The condition is always true." &&
	all.some(o => o.ruleId === "roblox-ts/lua-truthiness" && o.line === m.line && o.column === m.column && o.endLine === m.endLine && o.endColumn === m.endColumn);
