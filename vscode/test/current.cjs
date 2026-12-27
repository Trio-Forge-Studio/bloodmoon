// What `require("vscode")` gives in the tests: the window that `load.ts` opened last.
module.exports = globalThis.currentWindow;
