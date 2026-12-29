// A vehicle: constraints, attachments, vectors and frames.
const RunService = game.GetService("RunService");
const UserInputService = game.GetService("UserInputService");
interface Wheel { part: BasePart; spring: SpringConstraint; motor?: HingeConstraint; steer: boolean }
const KEYS = { [Enum.KeyCode.W.Name]: 1, [Enum.KeyCode.S.Name]: -1 };
export abstract class Vehicle<M extends Model = Model> {
	protected readonly wheels: Wheel[] = [];
	private speed = 0;
	abstract readonly top: number;
	constructor(protected readonly model: M & { Seat: VehicleSeat }) {
		for (const d of model.GetDescendants()) {
			if (!d.IsA("SpringConstraint")) continue;
			const part = d.Attachment1?.Parent;
			if (!part?.IsA("BasePart")) continue;
			this.wheels.push({ part, spring: d, motor: part.FindFirstChildWhichIsA("HingeConstraint"), steer: part.Name.sub(1, 1) === "F" });
		}
		model.Seat.GetPropertyChangedSignal("Occupant").Connect(() => this.seat(model.Seat.Occupant));
	}
	protected seat(h?: Humanoid) { if (h) h.JumpPower = 0; }
	step(dt: number) {
		const { CFrame: frame, AssemblyLinearVelocity: velocity } = this.model.Seat;
		const forward = velocity.Dot(frame.LookVector);
		let throttle = 0;
		for (const [name, sign] of pairs(KEYS)) if (UserInputService.IsKeyDown(Enum.KeyCode[name as "W"])) throttle += sign;
		this.speed = math.clamp(this.speed + throttle * dt * 10, -this.top, this.top);
		for (const { part, motor, steer } of this.wheels) {
			if (motor) motor.AngularVelocity = this.speed / (part.Size.Y / 2);
			const side = frame.RightVector.mul(-velocity.Dot(frame.RightVector)).mul(part.Mass * (steer ? 2 : 1));
			part.ApplyImpulseAtPosition(side.mul(dt), part.Position.sub(new Vector3(0, part.Size.Y / 2)));
		}
		return $tuple(forward, frame.ToObjectSpace(new CFrame(this.model.GetPivot().Position)).Position.Magnitude);
	}
}
export class Car extends Vehicle<Model & { Lights: Folder }> {
	readonly top = 80;
	protected override seat(h?: Humanoid) {
		super.seat(h);
		for (const l of this.model.Lights.GetChildren() as SpotLight[]) { l.Enabled = h !== undefined; l.Color = l.Color.Lerp(Color3.fromHex("#ff0000"), 0.5); }
	}
}
declare const m: Model & { Seat: VehicleSeat; Lights: Folder };
const car = new Car(m);
let total = 0;
const link = RunService.PreSimulation.Connect((dt) => { const [f, d] = car.step(dt); total += f * d; if (total > 1e6) link.Disconnect(); });
const grid = table.create(3, new Vector3int16(1, 2, 3)).map((v) => v.add(new Vector3int16(1)).X);
const region = new Region3(Vector3.zero, Vector3.one.mul(4)).ExpandToGrid(4);
const ray = new Ray(Vector3.zero, Vector3.yAxis); print(ray.ClosestPoint(region.CFrame.Position), region.Size.X, grid);
print(new Vector2(1, 2).Lerp(Vector2.one, 0.5).Angle(Vector2.xAxis), Vector3.FromNormalId(Enum.NormalId.Top), new Rect(0, 0, 1, 1).Width, new NumberRange(1, 2).Max, new Faces(Enum.NormalId.Top).Top, BrickColor.random().Color.R, new UDim2(0, 1, 0, 1).add(UDim2.fromOffset(1, 2)).X.Offset);
