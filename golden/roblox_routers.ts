// Remotes by name, animations, enums in switches, stats, overlaps and paths. One of its unions of numbers stands in another order than TypeScript's: `docs/flamework.md` says why at BrickColor.
type Handler<T extends Callback> = (player: Player, ...args: Parameters<T>) => ReturnType<T>;
interface Api { buy(id: string, n: number): boolean; name(): string }
type Keys<T> = { [K in keyof T]: T[K] extends Callback ? K : never }[keyof T];
class Router<A extends object> {
	private map = new Map<keyof A, Callback>();
	on<K extends Keys<A>>(k: K, h: A[K] extends Callback ? Handler<A[K]> : never) { this.map.set(k, h as Callback); return this; }
	call<K extends Keys<A>>(k: K, p: Player, ...a: A[K] extends Callback ? Parameters<A[K]> : never) { return this.map.get(k)?.(p, ...(a as unknown[])) as unknown; }
}
declare const pl: Player;
const r = new Router<Api>().on("buy", (p, id, n) => p.Name === id && n > 0).on("name", (p) => p.DisplayName);
print(r.call("buy", pl, "a", 1), r.call("name", pl));
const e = new Instance("BindableEvent") as BindableEvent<(a: number, b: Vector3) => void>;
e.Event.Connect((a, b) => print(b.mul(a)));
const [a, b] = e.Event.Wait();
print(b.add(new Vector3(a)));
function anim(h: Humanoid | AnimationController, id: `rbxassetid://${number}`) {
	const an = new Instance("Animation"); an.AnimationId = id;
	const animator = h.FindFirstChildOfClass("Animator") ?? new Instance("Animator", h);
	const track = animator.LoadAnimation(an);
	track.Priority = Enum.AnimationPriority.Action;
	track.GetMarkerReachedSignal("hit").Connect((v) => print(v));
	return track;
}
print(anim(pl.Character!.WaitForChild("Humanoid") as Humanoid, "rbxassetid://1").Length);
const byRarity: Record<Enum.PartType["Name"], number> = { Ball: 1, Block: 2, Cylinder: 3, Wedge: 4, CornerWedge: 5, Capsule: 6 };
for (const item of Enum.PartType.GetEnumItems()) print(byRarity[item.Name], item.Value);
const key = Enum.KeyCode["A"] as Enum.KeyCode;
switch (key) { case Enum.KeyCode.A: print("a"); break; case Enum.KeyCode.B: { print("b"); break; } default: print(key.Name); }
const stats = pl.WaitForChild("leaderstats") as Folder & { [k in "Coins" | "Gems"]: IntValue };
stats.Coins.Value += 5; stats.Gems.Value++;
for (const n of ["Coins", "Gems"] as const) stats[n].Changed.Connect((v) => print(n, v * 2));
const mouse = pl.GetMouse();
if (mouse.Target?.Parent?.IsA("Model")) print(mouse.Target.Parent.GetBoundingBox()[1].X);
const overlap = new OverlapParams(); overlap.FilterDescendantsInstances = [pl.Character!]; overlap.FilterType = Enum.RaycastFilterType.Exclude;
print(game.Workspace.GetPartBoundsInBox(new CFrame(), Vector3.one, overlap).some((p) => p.CanCollide), game.GetService("Players") === pl.Parent);
const rng = new Random(1); print(rng.NextInteger(1, 2), rng.NextUnitVector().X, tick() - os.clock(), string.format("%d", 3), "abc".size());
const [m0, m1] = "k=v".match("(%w+)=(%w+)"); print(m0, m1);
task.spawn((n: number) => print(n), 1); task.delay(1, () => {}); const th = coroutine.create(() => {}); task.cancel(th);
const pathfind = game.GetService("PathfindingService").CreatePath({ AgentRadius: 2, Costs: { Water: 20 } });
pathfind.ComputeAsync(Vector3.zero, Vector3.one);
if (pathfind.Status === Enum.PathStatus.Success) for (const w of pathfind.GetWaypoints()) print(w.Position, w.Action === Enum.PathWaypointAction.Jump);
