// node test/host.ts FOLDER
//
// A window with that folder, in a process of its own, so that a test can kill it.
import * as path from "node:path";
import { openWindow } from "./load.ts";

const folder = process.argv[2]!;
const { extension, act, context } = openWindow({ folders: [folder] });
extension.activate(context);
act.open(path.join(folder, "a.ts"));
setInterval(() => {}, 1000);
