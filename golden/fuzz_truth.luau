-- Compiled with roblox-ts v3.0.0-dev-d850993
-- What a type that waits for a type parameter can be, where it is tested.
local function partial(c)
	return if c ~= 0 and c == c and c ~= "" and c then 1 else 2
end
local function known(c)
	return if c then 1 else 2
end
local function both(c)
	return if c ~= 0 and c == c and c ~= "" and c then 1 else 2
end
local function record(c)
	return not (c ~= 0 and c == c and c ~= "" and c)
end
local function picked(c)
	return not (c ~= 0 and c == c and c ~= "" and c)
end
local function omitted(c)
	return not c
end
local function excluded(c)
	return c or 1
end
local function numbered(c)
	local _condition = c
	if not (_condition ~= 0 and _condition == _condition and _condition) then
		_condition = 1
	end
	return _condition
end
local function made(c)
	return c.new() or c
end
local function plain(c)
	return not (c ~= 0 and c == c and c ~= "" and c)
end
return {
	partial = partial,
	known = known,
	both = both,
	record = record,
	picked = picked,
	omitted = omitted,
	excluded = excluded,
	numbered = numbered,
	made = made,
	plain = plain,
}
