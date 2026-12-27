// Passes on all of what imports from it, and so gives it back its own exports. The Luau is compared and not run:
// roblox-ts's runtime library stops at a circle.
export * from "./second";
export { count as counted, label as named } from "./second";
export const own = 1;
