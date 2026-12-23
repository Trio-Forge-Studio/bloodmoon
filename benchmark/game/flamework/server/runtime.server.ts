import { Flamework } from "@flamework/core";
import { Logger } from "../shared/util/logger";

const log = new Logger("server");
const started = os.clock();

Flamework.addPaths("src/server/components");
Flamework.addPaths("src/server/services");
Flamework.ignite();

log.info(`ignited in ${string.format("%.3f", os.clock() - started)}s`);
