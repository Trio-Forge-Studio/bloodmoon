// The plain variant wires its controllers by hand, in the order Flamework would construct them.
import { InputController } from "./input-controller";
import { UiController } from "./ui-controller";
import { DataController } from "./data-controller";
import { NotificationController } from "./notification-controller";
import { InventoryController } from "./inventory-controller";
import { ShopController } from "./shop-controller";
import { CameraController } from "./camera-controller";
import { CombatController } from "./combat-controller";
import { RoundController } from "./round-controller";
import { QuestController } from "./quest-controller";
import { SettingsController } from "./settings-controller";
import { SoundController } from "./sound-controller";
import { createGeneratedControllers } from "./generated";

export const input = new InputController();
export const ui = new UiController(input);
export const data = new DataController();
export const notifications = new NotificationController();
export const inventory = new InventoryController(input);
export const shop = new ShopController();
export const camera = new CameraController();
export const combat = new CombatController(input, camera);
export const round = new RoundController(camera);
export const quests = new QuestController();
export const settings = new SettingsController(input);
export const sound = new SoundController();

export const CONTROLLERS: ReadonlyArray<object> = [
	input,
	data,
	notifications,
	inventory,
	shop,
	camera,
	combat,
	round,
	quests,
	settings,
	sound,
	...createGeneratedControllers(),
	ui,
];
