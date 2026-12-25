-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Which names of elements roblox-ts takes for hosts: those that begin with what has no upper case,
-- or is not in it.
local hosts = { React.createElement("a-é"), React.createElement("é-b", {
	size = 1,
}), React.createElement("aé"), React.createElement("b:é") }
local letters = { React.createElement("é"), React.createElement("ñA", {
	size = 2,
}), React.createElement("漢") }
local member = React.createElement(n["É"], {
	size = 3,
})
return {
	hosts = hosts,
	letters = letters,
	member = member,
}
