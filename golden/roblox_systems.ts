// Services: messages, purchases, input, tags, tweens and teleports. Three of its unions of numbers stand in another order than TypeScript's: `docs/flamework.md` says why at BrickColor.
const CollectionService = game.GetService("CollectionService");
const HttpService = game.GetService("HttpService");
const MarketplaceService = game.GetService("MarketplaceService");
const MessagingService = game.GetService("MessagingService");
const Players = game.GetService("Players");
const RunService = game.GetService("RunService");
const TeleportService = game.GetService("TeleportService");
const TextService = game.GetService("TextService");
const UserInputService = game.GetService("UserInputService");
const ContextActionService = game.GetService("ContextActionService");
const SoundService = game.GetService("SoundService");
const Debris = game.GetService("Debris");
const PhysicsService = game.GetService("PhysicsService");
const TweenService = game.GetService("TweenService");
const Workspace = game.GetService("Workspace");
const Lighting = game.GetService("Lighting");
const ReplicatedStorage = game.GetService("ReplicatedStorage");
const ServerStorage = game.GetService("ServerStorage");

interface Payload { kind: "join" | "leave"; id: number; at?: DateTime }
export function send(p: Payload) {
	const [ok, err] = pcall(() => MessagingService.PublishAsync("topic", HttpService.JSONEncode(p)));
	if (!ok) warn(`failed: ${err}`);
	return ok;
}
export function listen(cb: (p: Payload) => void) {
	return MessagingService.SubscribeAsync("topic", (m) => {
		const data = HttpService.JSONDecode(m.Data as string) as Payload;
		cb(data);
		print(m.Sent);
	});
}
MarketplaceService.ProcessReceipt = (info) => {
	const player = Players.GetPlayerByUserId(info.PlayerId);
	if (!player) return Enum.ProductPurchaseDecision.NotProcessedYet;
	print(info.ProductId, info.CurrencySpent, player.Name);
	return Enum.ProductPurchaseDecision.PurchaseGranted;
};
const [size] = [TextService.GetTextSize("x", 12, Enum.Font.Gotham, new Vector2(100, math.huge))];
print(size.X * 2, size.div(2), size.mul(new Vector2(1, 2)));
ContextActionService.BindAction("jump", (name, state, input) => {
	if (state !== Enum.UserInputState.Begin) return Enum.ContextActionResult.Pass;
	print(name, input.KeyCode.Name, input.Position.sub(input.Delta).Magnitude);
	return Enum.ContextActionResult.Sink;
}, false, Enum.KeyCode.Space, Enum.UserInputType.Touch);
const conns = new Array<RBXScriptConnection>();
conns.push(RunService.Heartbeat.Connect((dt) => print(dt)), RunService.Stepped.Connect((t, dt) => print(t + dt)));
for (const c of conns) c.Disconnect();
for (const tagged of CollectionService.GetTagged("Door")) {
	if (tagged.IsA("Model") && tagged.PrimaryPart) tagged.PivotTo(tagged.PrimaryPart.CFrame.mul(CFrame.Angles(0, math.rad(90), 0)));
	else if (tagged.IsA("BasePart")) Debris.AddItem(tagged, 3);
}
const hit = Workspace.Raycast(new Vector3(), Vector3.yAxis.mul(-10), new RaycastParams());
if (hit?.Instance.IsA("Terrain")) print(hit.Material === Enum.Material.Grass, hit.Position.add(hit.Normal));
print(UserInputService.GetKeysPressed().map((k) => k.KeyCode.Value).reduce((a, b) => a + b, 0));
const t = TweenService.Create(Lighting, new TweenInfo(1, Enum.EasingStyle.Quad), { ClockTime: 12, Ambient: new Color3(1, 1, 1) });
t.Completed.Once((s) => print(s === Enum.PlaybackState.Completed));
t.Play();
const o = new Instance("TeleportOptions");
o.ShouldReserveServer = true;
print(TeleportService.TeleportAsync(1, Players.GetPlayers(), o).PrivateServerId);
print(ReplicatedStorage.FindFirstChild("A")?.FindFirstChildOfClass("Folder")?.GetChildren().size() ?? 0, ServerStorage.WaitForChild("B", 2)?.Name);
print(SoundService.GetListener()[0] === Enum.ListenerType.Camera, PhysicsService.GetRegisteredCollisionGroups().size());
