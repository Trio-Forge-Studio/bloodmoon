import { ComponentPlugin } from "@flamework/components";
import { Flamework } from "@flamework/core";
import { Logger } from "../shared/util/logger";

const log = new Logger("client");
const started = os.clock();

Flamework.createModule()
	.registerProviders("src/client/controllers")
	.includePlugin(ComponentPlugin.fromPath("src/client/components"))
	.ignite();

log.info(`ignited in ${string.format("%.3f", os.clock() - started)}s`);
