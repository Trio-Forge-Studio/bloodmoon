import { "back\\slash" as slash, 'single\'s "double"' as quotes, "abc" as letters, "ab\u{63}" as again } from "./quotedNames";
import { "chan\\ges" as changes, "twqice" as twice, plain, "end" as last } from "./quotedNames";

export { "back\\slash" as "re\\slash", "tab\there" as tab, "plain" } from "./quotedNames";
export * as "every\\thing" from "./quotedNames";
export const all = [slash, quotes, letters, again, changes, twice(changes)];
export const made = [new plain(), new last()];
