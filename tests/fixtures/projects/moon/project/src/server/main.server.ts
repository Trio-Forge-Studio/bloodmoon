import { createMoon, moveMoon } from "../shared/moon";

const Players = game.GetService("Players");

/** Gives a player a score. Roblox shows what is in a folder named "leaderstats". */
function addScore(player: Player) {
  const leaderstats = new Instance("Folder");
  leaderstats.Name = "leaderstats";
  const moons = new Instance("IntValue");
  moons.Name = "Moons";
  moons.Parent = leaderstats;
  leaderstats.Parent = player;
}

const moon = createMoon();
const click = new Instance("ClickDetector");
click.MaxActivationDistance = 100;
click.Parent = moon;

click.MouseClick.Connect((player) => {
  const moons = player.FindFirstChild("leaderstats")?.FindFirstChild("Moons");
  if (moons?.IsA("IntValue")) {
    moons.Value += 1;
    moveMoon(moon);
  }
});

Players.PlayerAdded.Connect(addScore);
for (const player of Players.GetPlayers()) {
  addScore(player);
}
