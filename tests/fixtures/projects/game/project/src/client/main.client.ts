import { bump } from "shared/counter";
import { view } from "./ui";
import("shared/util").then(util => print(util.twice(1)));
import("server/secret").then(m => print(m.secret));
print(view, bump());
