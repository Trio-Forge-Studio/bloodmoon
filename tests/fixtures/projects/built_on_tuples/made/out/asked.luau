-- Compiled with roblox-ts v3.0.0-dev-d850993
local function read()
	return unpack(nil)
end
local Reader
do
	Reader = setmetatable({}, {
		__tostring = function()
			return "Reader"
		end,
	})
	Reader.__index = Reader
	function Reader.new(...)
		local self = setmetatable({}, Reader)
		return self:constructor(...) or self
	end
	function Reader:constructor()
	end
	function Reader:read()
		return unpack(nil)
	end
end
local all = function(from)
	local _array = {}
	local _length = #_array
	local _iterFunc = from
	while true do
		local _results = { _iterFunc() }
		if _results[1] == nil then
			break
		end
		_length += 1
		_array[_length] = _results
	end
	return _array
end
return {
	read = read,
	Reader = Reader,
	all = all,
}
