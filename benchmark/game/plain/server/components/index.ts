import { ComponentRegistry } from "../../shared/components";
import { Tags } from "../../shared/tags";
import { EnemyModel } from "./enemy-model";
import { Hazard } from "./hazard";
import { SpawnPoint } from "./spawn-point";
import { startGeneratedComponents } from "./generated";

export const registries = {
	enemies: new ComponentRegistry(Tags.Enemy, EnemyModel, (instance) => instance.IsA("Model")),
	hazards: new ComponentRegistry(Tags.Hazard, Hazard, (instance) => instance.IsA("BasePart")),
	spawnPoints: new ComponentRegistry(Tags.SpawnPoint, SpawnPoint, (instance) => instance.IsA("BasePart")),
};

export function startComponents() {
	for (const [, registry] of pairs(registries)) registry.start();
	startGeneratedComponents();
}
