// Passes on all of what imports from it, and so gives it back its own exports.
export * from "./second";
export { count as counted, label as named } from "./second";
export const own = 1;
