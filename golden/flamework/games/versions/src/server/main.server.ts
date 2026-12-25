import { Flamework } from "@flamework/core";
import { crate } from "./moods";

Flamework.addPaths("src/server");
print(crate.open());
Flamework.ignite();
