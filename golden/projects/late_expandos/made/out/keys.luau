-- Compiled with roblox-ts v3.0.0-dev-d850993
-- Constants that name properties of functions in other files.
local NAME = "displayName"
local PLACE = 2
local Kind
do
	local _inverse = {}
	Kind = setmetatable({}, {
		__index = _inverse,
	})
	Kind.Small = 0
	_inverse[0] = "Small"
	Kind.Big = "big"
end
local KEYS = {
	deep = "deep",
}
local only = "only"
local default = only
return {
	NAME = NAME,
	PLACE = PLACE,
	Kind = Kind,
	KEYS = KEYS,
	default = default,
}
