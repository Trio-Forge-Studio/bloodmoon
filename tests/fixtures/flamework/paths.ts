// Paths as Rojo places them.
import { Flamework } from "@flamework/core";

Flamework.addPaths("./src");
Flamework.addPaths("./src/shop");
Flamework.addPaths("src/shop/index.ts");
Flamework.addPaths("src/shop/init.server.ts");
Flamework.addPaths("src/a.b.c.ts");
Flamework.addPaths("src/index.d.ts");
Flamework.addPaths("src/../src/view.tsx");
Flamework.addPaths("src/shop/");
const kept = 1;
Flamework.addPaths("src/inner folder");
print(kept);
