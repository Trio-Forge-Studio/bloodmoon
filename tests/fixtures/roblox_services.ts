const Players = game.GetService("Players");
const RunService = game.GetService("RunService");
const TweenService = game.GetService("TweenService");

export function greet(player: Player) {
	print(player.Name, player.UserId + 1);
	const character = player.Character ?? player.CharacterAdded.Wait()[0];
	const humanoid = character.FindFirstChildOfClass("Humanoid");
	if (humanoid) {
		humanoid.Health = math.min(humanoid.Health + 10, humanoid.MaxHealth);
		humanoid.Died.Once(() => print(`${player.Name} died`));
	}
}

for (const player of Players.GetPlayers()) greet(player);
const added = Players.PlayerAdded.Connect(greet);
Players.PlayerRemoving.Connect((player) => {
	print(player.DisplayName);
	if (player === Players.LocalPlayer) added.Disconnect();
});

let elapsed = 0;
RunService.Heartbeat.Connect((dt) => {
	elapsed += dt;
});

export function fade(part: BasePart, goal: number) {
	const info = new TweenInfo(0.5, Enum.EasingStyle.Quad, Enum.EasingDirection.Out);
	const tween = TweenService.Create(part, info, { Transparency: goal });
	tween.Play();
	const [state] = tween.Completed.Wait();
	return state === Enum.PlaybackState.Completed;
}
