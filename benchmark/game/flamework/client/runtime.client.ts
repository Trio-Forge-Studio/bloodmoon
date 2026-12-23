import { Flamework } from "@flamework/core";
import { Logger } from "../shared/util/logger";

const log = new Logger("client");
const started = os.clock();

Flamework.addPaths("src/client/components");
Flamework.addPaths("src/client/controllers");
Flamework.ignite();

log.info(`ignited in ${string.format("%.3f", os.clock() - started)}s`);
