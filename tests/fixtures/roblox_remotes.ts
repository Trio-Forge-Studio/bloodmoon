type Remotes = {
	buy: RemoteFunction<(item: string, count: number) => boolean>;
	notify: RemoteEvent<(text: string, kind?: "info" | "warn") => void>;
	aim: UnreliableRemoteEvent<(at: Vector3) => void>;
};
const RS = game.GetService("ReplicatedStorage") as ReplicatedStorage & { remotes: Folder & Remotes };
const { buy, notify, aim } = RS.remotes;

const bus = new Instance("BindableEvent") as BindableEvent<(what: string, amount: number) => void>;
const ask = new Instance("BindableFunction") as BindableFunction<(n: number) => string>;
ask.OnInvoke = (n) => `${n * 2}`;
print(ask.Invoke(4).size());
bus.Event.Connect((what, amount) => print(what.lower(), amount % 3));
bus.Fire("Hello", 7);
const [what, amount] = bus.Event.Wait();
print(what, amount);

const stock: { [name: string]: number | undefined } = { sword: 3, shield: 0 };
buy.OnServerInvoke = (player, item, count) => {
	if (!typeIs(item, "string") || !typeIs(count, "number")) return false;
	const left = stock[item];
	if (left === undefined || left < count) {
		notify.FireClient(player, `no ${item}`, "warn");
		return false;
	}
	stock[item] = left - count;
	notify.FireAllClients(`${player.Name} bought ${count} ${item}${count === 1 ? "" : "s"}`);
	return true;
};
const last = new Map<Player, Vector3>();
aim.OnServerEvent.Connect((player, at) => {
	if (!typeIs(at, "Vector3")) return;
	const before = last.get(player);
	if (before && at.sub(before).Magnitude > 50) return;
	last.set(player, at);
});
function ray(origin: Vector3, direction: Vector3, ignore: ReadonlyArray<Instance>) {
	const params = new RaycastParams();
	params.FilterType = Enum.RaycastFilterType.Exclude;
	params.FilterDescendantsInstances = [...ignore];
	const hit = game.GetService("Workspace").Raycast(origin, direction.mul(100), params);
	return hit && { part: hit.Instance, at: hit.Position, normal: hit.Normal, material: hit.Material };
}
const hit = ray(Vector3.zero, Vector3.yAxis.mul(-1), []);
if (hit) print(hit.part.Name, hit.at.Dot(hit.normal), hit.material === Enum.Material.Grass ? "grass" : hit.material.Name);
const region = new Region3(new Vector3(-1, -1, -1), Vector3.one).ExpandToGrid(4);
print(region.Size.X, region.CFrame.Position);
