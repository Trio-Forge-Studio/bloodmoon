-- Compiled with roblox-ts v3.0.0-dev-d850993
-- The code stands above the types, and the list above the alias that leads to it.
local key = "size"
local place = 0
local function holds(key)
	if key ~= 0 and key == key and key then
		return "holds"
	end
	return "zero"
end
local both = { holds(0), holds("0") }
local longer = { "", true, 5 }
local other = { "", true, 5 }
local function first(list)
	local _value = list[1]
	return if _value ~= "" and _value then "holds" else "empty"
end
local function begin(list)
	local _value = list[1]
	return if _value ~= "" and _value then "holds" else "empty"
end
local all = { first(longer), begin(other), `{longer[1]}!`, #longer }
-- The other way round.
return {
	holds = holds,
	first = first,
	begin = begin,
	key = key,
	place = place,
	both = both,
	longer = longer,
	other = other,
	all = all,
}
