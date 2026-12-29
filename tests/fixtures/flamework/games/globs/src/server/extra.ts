import { Flamework } from "@flamework/core";

export function load() {
	Flamework.addPathsGlob("../shared/*.ts");
	Flamework.addPathsGlob("src/server/systems/**");
}
