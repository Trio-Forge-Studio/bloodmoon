-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Items that are equal for the function keep the order they had.
local players = { {
	name = "a",
	team = 2,
}, {
	name = "b",
	team = 1,
}, {
	name = "c",
	team = 2,
}, {
	name = "d",
	team = 1,
}, {
	name = "e",
	team = 2,
}, {
	name = "f",
	team = 1,
}, {
	name = "g",
	team = 2,
}, {
	name = "h",
	team = 1,
} }
table.sort(players, function(a, b)
	return a.team < b.team
end)
local _arg0 = function(player)
	return player.team
end
-- ▼ ReadonlyArray.map ▼
local _newValue = table.create(#players)
for _k, _v in players do
	_newValue[_k] = _arg0(_v, _k - 1, players)
end
-- ▲ ReadonlyArray.map ▲
print("teams:", table.concat(_newValue, " "))
local _arg0_1 = function(player)
	return player.name
end
-- ▼ ReadonlyArray.map ▼
local _newValue_1 = table.create(#players)
for _k, _v in players do
	_newValue_1[_k] = _arg0_1(_v, _k - 1, players)
end
-- ▲ ReadonlyArray.map ▲
print("names:", table.concat(_newValue_1, " "))
return nil
