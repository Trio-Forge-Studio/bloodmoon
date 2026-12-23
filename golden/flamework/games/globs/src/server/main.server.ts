import { Flamework } from "@flamework/core";
import { tools } from "@rbxts/kit";

Flamework.addPathsGlob("src/server/**/*.ts");
Flamework.addPathsGlob("src/server/systems/**");
Flamework.addPathsGlob("./serv*");
Flamework.addPathsGlob("src/server/*/index.ts");
Flamework.addPathsGlob("src/nowhere/*");
Flamework.addPathsGlob("src/**/a?pha/**/*");
print(tools);
Flamework.ignite();
