// Links to what the repository says of the version on npm. `main` is ahead of it, so what it says there may not
// work for a reader yet. The website goes online from the commit of the version it describes.
import { git } from "./dates.mjs";
import { repo } from "./site";
import { version } from "./source";

const commit = git(["rev-parse", "HEAD"]) || "main";

/** A file or a folder of the repository, as it was when this website was built. */
export const released = (path: string) => `${repo}/${/\.\w+(#|$)/.test(path) ? "blob" : "tree"}/${commit}/${path}`;

/** The extension for VS Code, which `release.yml` puts beside each release on GitHub. */
export const extension = `${repo}/releases/download/v${version}/bloodmoon-vscode.vsix`;
