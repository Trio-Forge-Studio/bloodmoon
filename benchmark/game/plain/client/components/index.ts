import { ComponentRegistry } from "../../shared/components";
import { Tags } from "../../shared/tags";
import { HealthBar } from "./health-bar";
import { Nameplate } from "./nameplate";

export const registries = {
	healthBars: new ComponentRegistry(Tags.Enemy, HealthBar, (instance) => instance.IsA("Model")),
	nameplates: new ComponentRegistry(Tags.Nameplate, Nameplate, (instance) => instance.IsA("Model")),
};

export function startComponents() {
	for (const [, registry] of pairs(registries)) registry.start();
}
