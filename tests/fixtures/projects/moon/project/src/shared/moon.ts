const Workspace = game.GetService("Workspace");

/** Moves the moon to a random place around the spawn. */
export function moveMoon(moon: Part) {
  moon.Position = new Vector3(
    math.random(-30, 30),
    math.random(6, 20),
    math.random(-30, 30),
  );
}

/** Makes a glowing red ball and puts it in the world. */
export function createMoon() {
  const moon = new Instance("Part");
  moon.Name = "Moon";
  moon.Shape = Enum.PartType.Ball;
  moon.Size = new Vector3(6, 6, 6);
  moon.Color = Color3.fromRGB(201, 43, 43);
  moon.Material = Enum.Material.Neon;
  moon.Anchored = true;
  moveMoon(moon);
  moon.Parent = Workspace;
  return moon;
}
