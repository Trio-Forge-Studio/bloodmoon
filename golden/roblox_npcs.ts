const PathfindingService = game.GetService("PathfindingService");
const Workspace = game.GetService("Workspace");
type State = { kind: "idle"; since: number } | { kind: "chase"; target: Model } | { kind: "dead" };
abstract class Entity<M extends Model = Model> {
	protected humanoid: Humanoid;
	constructor(public readonly model: M) {
		const h = model.FindFirstChildOfClass("Humanoid");
		assert(h, "no humanoid");
		this.humanoid = h;
	}
	abstract update(dt: number): void;
	position() { return this.model.GetPivot().Position; }
	alive(): boolean { return this.humanoid.Health > 0; }
}
type NpcModel = Model & { HumanoidRootPart: BasePart & { Voice: Sound }; Head: MeshPart };
class Npc extends Entity<NpcModel> {
	private state: State = { kind: "idle", since: os.clock() };
	constructor(model: NpcModel, private speed = 16) {
		super(model);
		this.humanoid.Died.Once(() => { this.state = { kind: "dead" }; });
		this.humanoid.WalkSpeed = speed;
	}
	update(dt: number) {
		switch (this.state.kind) {
			case "idle": {
				const near = this.nearest();
				if (near !== undefined && os.clock() - this.state.since > 1) this.state = { kind: "chase", target: near };
				break;
			}
			case "chase":
				this.chase(this.state.target);
				if (this.state.target.GetPivot().Position.sub(this.position()).Magnitude > 60 + dt) this.state = { kind: "idle", since: os.clock() };
				break;
			default:
				this.model.HumanoidRootPart.Voice.Stop();
		}
	}
	private nearest(): Model | undefined {
		let best: Model | undefined;
		let least = math.huge;
		for (const player of game.GetService("Players").GetPlayers()) {
			const character = player.Character;
			if (!character?.PrimaryPart) continue;
			const distance = character.PrimaryPart.Position.sub(this.position()).Magnitude;
			if (distance < least) [best, least] = [character, distance];
		}
		return best;
	}
	private chase(target: Model) {
		const path = PathfindingService.CreatePath({ AgentRadius: 2, AgentCanJump: true, Costs: { Water: 20 } });
		path.ComputeAsync(this.position(), target.GetPivot().Position);
		if (path.Status !== Enum.PathStatus.Success) return;
		const points = path.GetWaypoints();
		const nxt = points[1];
		if (nxt?.Action === Enum.PathWaypointAction.Jump) this.humanoid.ChangeState(Enum.HumanoidStateType.Jumping);
		this.humanoid.MoveTo(nxt.Position, target.PrimaryPart);
	}
}
const npcs = Workspace.GetDescendants()
	.filter((d): d is NpcModel => d.IsA("Model") && d.Name === "Npc")
	.map((m) => new Npc(m, m.GetAttribute("speed") as number | undefined));
game.GetService("RunService").Heartbeat.Connect((dt) => { for (const n of npcs) if (n.alive()) n.update(dt); });
