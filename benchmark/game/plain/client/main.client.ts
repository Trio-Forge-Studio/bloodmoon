import { ignite } from "../shared/lifecycle";
import { Logger } from "../shared/util/logger";
import { CONTROLLERS } from "./controllers";
import { startComponents } from "./components";

const log = new Logger("client");
const started = os.clock();

ignite(CONTROLLERS);
startComponents();

log.info(`ignited in ${string.format("%.3f", os.clock() - started)}s`);
