-- Compiled with roblox-ts v3.0.0-dev-d850993
local Rarity
do
	local _inverse = {}
	Rarity = setmetatable({}, {
		__index = _inverse,
	})
	Rarity.Common = 0
	_inverse[0] = "Common"
	Rarity.Rare = 1
	_inverse[1] = "Rare"
	Rarity.Epic = 10
	_inverse[10] = "Epic"
end
return {
	Rarity = Rarity,
}
