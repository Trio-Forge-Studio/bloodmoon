import { Controller, OnRender } from "@flamework/core";
import { Workspace } from "@rbxts/services";
import { settings } from "../store/data";

const MAX_ANGLE = math.rad(4);

/** Camera shake, driven by trauma that fades: big hits shake more, and for longer. */
@Controller()
export class CameraController implements OnRender {
	private trauma = 0;
	private decay = 1;
	private time = 0;
	private applied = new CFrame();

	shake(intensity: number, duration: number) {
		if (settings()?.cameraShake === false) return;
		this.trauma = math.clamp(this.trauma + intensity, 0, 1);
		this.decay = math.max(this.decay, this.trauma / math.max(duration, 0.05));
	}

	stop() {
		this.trauma = 0;
	}

	onRender(dt: number) {
		const camera = Workspace.CurrentCamera;
		if (!camera) return;
		// Take off last frame's offset first, so that the shake never drifts the camera.
		const base = camera.CFrame.mul(this.applied.Inverse());
		if (this.trauma <= 0) {
			if (this.applied !== CFrame.identity) {
				camera.CFrame = base;
				this.applied = CFrame.identity;
			}
			return;
		}
		this.time += dt;
		const amount = this.trauma * this.trauma * MAX_ANGLE;
		const pitch = math.noise(this.time * 18, 1.5) * amount;
		const yaw = math.noise(this.time * 18, 7.25) * amount;
		const roll = math.noise(this.time * 18, 13.5) * amount * 0.5;
		this.applied = CFrame.Angles(pitch, yaw, roll);
		camera.CFrame = base.mul(this.applied);
		this.trauma = math.max(0, this.trauma - this.decay * dt);
		if (this.trauma === 0) this.decay = 1;
	}
}
