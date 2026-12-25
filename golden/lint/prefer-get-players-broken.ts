// rules: roblox-ts/prefer-get-players
// fixes differ: the plugin's go by the name, also of what has no `GetPlayers`
export function shadow(Players: Instance) {
	return Players.GetChildren();
}

export function either(Players: Players | Instance) {
	return Players.GetChildren();
}
