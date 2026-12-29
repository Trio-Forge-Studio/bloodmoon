// rules: roblox-ts/no-implicit-self
// fixes differ: the plugin's make no code where no name follows the colon, and drop comments
game:(workspace.Destroy)();
game:((workspace.Destroy()));
game:(workspace?.Destroy)();
game:(workspace?.FindFirstChild("a"))!.Destroy();
game:new Instance("Part").Destroy();
game:"text".size();
game:/* why */GetService("Players");
game/* why */:GetService("Players");
