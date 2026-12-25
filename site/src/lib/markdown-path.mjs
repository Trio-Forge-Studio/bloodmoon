// @ts-check
/** Where the Markdown of the page at `path` is, when it is one of the documentation: /docs/lint/ is /docs/lint.md. @param {string} path */
export const markdownPath = (path) => (/^\/docs\/.+\/$/.test(path) ? `${path.slice(0, -1)}.md` : undefined);
