import { Controller, OnStart } from "@flamework/core";
import { Players, Workspace } from "@rbxts/services";
import { Events } from "../network";
import { InputController } from "./input-controller";
import { CameraController } from "./camera-controller";
import { equipment, inventoryByKey } from "../store/data";
import { pushHit } from "../store/round";
import { getItemOfKind } from "../../shared/config/items";
import { DASH } from "../../shared/config/abilities";
import { WeaponDefinition } from "../../shared/types/items";
import { HitReport } from "../../shared/types/combat";
import { Cooldowns } from "../../shared/util/cooldown";

/** Sends attacks and abilities, and shows the hits that come back. */
@Controller()
export class CombatController implements OnStart {
	private readonly cooldowns = new Cooldowns<string>();
	private sequence = 0;

	constructor(
		private readonly input: InputController,
		private readonly camera: CameraController,
	) {}

	onStart() {
		this.input.onAction("attack", () => this.attack());
		this.input.onAction("ability", () => this.castWeaponAbility());
		this.input.onAction("dash", () => this.dash());
		Events.hit.connect((report) => this.onHit(report));
	}

	weapon(): WeaponDefinition | undefined {
		const key = equipment().weapon;
		if (key === undefined) return undefined;
		const stack = inventoryByKey().get(key);
		return stack ? getItemOfKind(stack.item, "weapon") : undefined;
	}

	private attack() {
		const weapon = this.weapon();
		if (!this.cooldowns.tryUse("attack", weapon?.cooldown ?? 0.45)) return;
		const root = this.root();
		if (!root) return;
		this.sequence++;
		Events.attack.fire({ origin: root.Position, direction: this.aimDirection(root), sequence: this.sequence });
	}

	private castWeaponAbility() {
		const ability = this.weapon()?.ability;
		if (ability === undefined || !this.cooldowns.tryUse(ability, 1)) return;
		Events.useAbility.fire(ability, this.aimPoint());
	}

	private dash() {
		const root = this.root();
		if (!root || !this.cooldowns.tryUse(DASH, 4)) return;
		Events.useAbility.fire(DASH, root.Position.add(this.aimDirection(root).mul(20)));
	}

	private onHit(report: HitReport) {
		pushHit(report);
		const { target } = report;
		if (target.type === "player" && target.userId === Players.LocalPlayer.UserId) {
			this.camera.shake(math.clamp(report.damage / 40, 0.15, 0.7), 0.35);
		} else if (report.killed && report.critical) {
			this.camera.shake(0.12, 0.15);
		}
	}

	private root(): BasePart | undefined {
		const root = Players.LocalPlayer.Character?.FindFirstChild("HumanoidRootPart");
		return root?.IsA("BasePart") ? root : undefined;
	}

	private aimPoint(): Vector3 {
		return Players.LocalPlayer.GetMouse().Hit.Position;
	}

	private aimDirection(root: BasePart): Vector3 {
		const toMouse = this.aimPoint().sub(root.Position).mul(new Vector3(1, 0, 1));
		if (toMouse.Magnitude > 0.5) return toMouse.Unit;
		const look = Workspace.CurrentCamera?.CFrame.LookVector ?? root.CFrame.LookVector;
		const flat = look.mul(new Vector3(1, 0, 1));
		return flat.Magnitude > 1e-3 ? flat.Unit : new Vector3(0, 0, -1);
	}
}
