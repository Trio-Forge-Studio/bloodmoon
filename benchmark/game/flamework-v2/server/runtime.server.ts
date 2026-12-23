import { ComponentPlugin } from "@flamework/components";
import { Flamework } from "@flamework/core";
import { Logger } from "../shared/util/logger";

const log = new Logger("server");
const started = os.clock();

Flamework.createModule()
	.registerProviders("src/server/services")
	.includePlugin(ComponentPlugin.fromPath("src/server/components"))
	.ignite();

log.info(`ignited in ${string.format("%.3f", os.clock() - started)}s`);
