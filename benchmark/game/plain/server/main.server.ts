import { ignite } from "../shared/lifecycle";
import { Logger } from "../shared/util/logger";
import { SERVICES } from "./services";
import { startComponents } from "./components";

const log = new Logger("server");
const started = os.clock();

ignite(SERVICES);
startComponents();

log.info(`ignited in ${string.format("%.3f", os.clock() - started)}s`);
